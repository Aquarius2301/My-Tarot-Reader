using MediatR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using MyTarotReader.Application.Common.Exceptions;
using MyTarotReader.Application.Constants.Errors;
using MyTarotReader.Application.Features.Shop.Helpers;
using MyTarotReader.Application.Persistence;
using MyTarotReader.Application.Services;
using MyTarotReader.Application.Settings;
using MyTarotReader.Domain.Entities;
using MyTarotReader.Domain.Enums;
using PayOS.Models.V2.PaymentRequests;

namespace MyTarotReader.Application.Features.Shop;

public class CreatePaymentCommandHandler(
    IAppDbContext context,
    IOptions<PayOsSetting> payOsSetting,
    IPayOsClientService payOsClientService
) : IRequestHandler<CreatePaymentCommand, CreatePaymentResult>
{
    private readonly PayOsSetting _payOsSetting = payOsSetting.Value;

    public async Task<CreatePaymentResult> Handle(
        CreatePaymentCommand request,
        CancellationToken cancellationToken = default
    )
    {
        var normalizedCode = request.PackageCode.Trim();
        var package =
            await context
                .ShopPackages.AsNoTracking()
                .FirstOrDefaultAsync(
                    p => p.IsEnabled && p.Code.ToLower() == normalizedCode.ToLower(),
                    cancellationToken
                )
            ?? throw new BadRequestException(ShopErrorCode.InvalidPackage);

        var orderCode = ShopHelper.GenerateOrderCode();
        var paymentOrder = new PaymentOrder
        {
            UserId = request.UserId,
            OrderCode = orderCode,
            PackageCode = package.Code,
            AmountVnd = package.Price,
            RedCoins = package.RedCoins,
            WhiteCoins = package.WhiteCoins,
            Status = PaymentOrderStatus.Pending,
        };
        context.PaymentOrders.Add(paymentOrder);
        await context.SaveChangesAsync(cancellationToken);

        CreatePaymentLinkResponse response;
        try
        {
            response = await payOsClientService.CreatePaymentLinkAsync(
                new CreatePaymentLinkRequest
                {
                    OrderCode = orderCode,
                    Amount = package.Price,
                    Description = $"Buy {package.RedCoins} coins",
                    ReturnUrl = AppendOrderId(_payOsSetting.ReturnUrl, paymentOrder.Id),
                    CancelUrl = AppendOrderId(_payOsSetting.CancelUrl, paymentOrder.Id),
                    Items =
                    [
                        new PaymentLinkItem
                        {
                            Name = $"Package {package.Code}",
                            Quantity = 1,
                            Price = package.Price,
                        },
                    ],
                },
                cancellationToken
            );
        }
        catch (InternalServerException ex)
        {
            paymentOrder.Status = PaymentOrderStatus.Failed;
            await context.SaveChangesAsync(cancellationToken);
            throw new InternalServerException(ShopErrorCode.CreatePaymentFailed, ex.Message, ex);
        }

        paymentOrder.PayOsPaymentLinkId = string.IsNullOrEmpty(response.PaymentLinkId)
            ? null
            : response.PaymentLinkId;
        paymentOrder.CheckoutUrl = string.IsNullOrEmpty(response.CheckoutUrl)
            ? null
            : response.CheckoutUrl;
        paymentOrder.QrCode = string.IsNullOrEmpty(response.QrCode) ? null : response.QrCode;
        await context.SaveChangesAsync(cancellationToken);

        return new CreatePaymentResult(
            paymentOrder.Id,
            orderCode,
            response.CheckoutUrl,
            response.QrCode,
            package.Price,
            package.RedCoins,
            package.WhiteCoins
        );
    }

    /// <summary>Appends the payment order id to a return/cancel url as a path segment.</summary>
    /// <remarks>
    /// PayOS redirects the buyer straight back to the shop checkout page, so the url must
    /// end with the order id path segment (<c>/shop/checkout/{orderId}</c>) for the SPA route
    /// to resolve. PayOS adds its own query parameters (eg <c>orderCode</c>) on top.
    /// </remarks>
    private static string AppendOrderId(string url, Guid orderId) =>
        string.IsNullOrEmpty(url) ? url : $"{url.TrimEnd('/')}/{orderId}";
}
