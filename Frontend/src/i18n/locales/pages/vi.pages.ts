export const viPages = {
  page: {
    notFound: {
      title: "Không tìm thấy trang",
      description: "Trang bạn tìm không tồn tại hoặc đã bị di chuyển.",
      backHome: "Về trang chủ",
      goBack: "Quay lại",
    },
    home: {
      title: "Trang chủ",
      heroTitle: "Chào mừng bạn đến với My Tarot Reader",
      heroTitleHighlight: "Lắng Nghe Thông Điệp Từ Vũ Trụ & Những Lá Bài",
      heroDescription:
        "Giải mã vận mệnh, tình yêu, và sự nghiệp với công nghệ phân tích Tarot kết hợp AI.",
      heroDescription2:
        "Nhận câu trả lời chính xác và lời khuyên chữa lành tâm hồn ngay lập tức.",
      heroDrawCard: "Rút Bài Hôm Nay",
      heroUpgradePro: "Nâng Cấp PRO",
      heroLoginNow: "Đăng nhập ngay",
      streakTitle: "Điểm danh hàng ngày",
      streakCycle: "Chu kỳ",
      streakSubtitle:
        "Điểm danh mỗi ngày để nhận xu trắng và duy trì chuỗi năng lượng",
      streakCurrentStreak: "Chuỗi liên tiếp hiện tại",
      streakLongestStreak: "Kỷ lục của tôi",
      streakNextReward: "Phần thưởng tiếp theo",
      streakDays: "ngày",
      streakCoins: "xu",
      streakCheckIn: "Điểm danh",
      streakCheckedInToday: "Đã điểm danh hôm nay",
      streakCheckInSuccess: "Điểm danh thành công",
      streakReward: "Phần thưởng hôm nay",
      streakSaverUsed: "Đã dùng bảo vệ chuỗi tháng này",
      streakSaverAvailable: "Còn lượt bảo vệ chuỗi tháng này",
      streakSaverResetIn:
        "Còn {{days}} ngày nữa sẽ tự reset (00:00 mùng 1, giờ VN)",
      streakSaverDescription:
        "Chỉ dùng được khi chuỗi đạt ngày 2, tự động kích hoạt khi bỏ lỡ ngày",
      streakDay1: "Ngày 1",
      streakDay2: "Ngày 2",
      streakDay3: "Ngày 3",
      streakDay4: "Ngày 4",
      streakDay5: "Ngày 5",
      streakDay6: "Ngày 6",
      streakDay7: "Ngày 7",
      liveFeedTitle: "Hoạt động trực tiếp",
      liveFeedEmpty: "Chưa có hoạt động nào gần đây.",
      liveFeedDraw: "Một người dùng vừa rút một lá Tarot.",
      liveFeedDrawWithCard:
        "Một người dùng vừa rút lá {{card}} ({{orientation}}).",
      liveFeedAiTarot: "Một người dùng vừa hoàn thành một lượt AI Tarot.",
      liveFeedDeepTarot:
        "Một người dùng vừa hoàn thành một lượt trải bài chuyên sâu.",
      liveFeedDeepTarotWithSpread:
        "Một người dùng vừa hoàn thành một lượt trải bài chuyên sâu: {{spread}}.",
    },
    tarot: {
      parentTitle: "Rút bài Tarot",
      title: "Rút 1 lá",
      subTitle:
        "Hãy để tâm trí thư thái, tập trung vào câu hỏi của bạn rồi chọn một lá bài.",
      yourCard: "Lá bài của bạn",
      upright: "Xuôi",
      reversed: "Ngược",
      drawAgain: "Rút lại",

      saving: "Đang lưu lá bài của bạn…",
      cooldown:
        "<strong>Lượt rút tiếp theo sẽ mở sau {{hours}} giờ {{minutes}} phút. <btn>Đăng nhập ngay</btn> để rút thêm bài.</strong>",
    },
    aiTarot: {
      title: "AI Tarot",
      subTitle:
        "Nhận trải bài Tarot cá nhân hóa dựa trên câu hỏi của bạn và năng lượng vũ trụ.",
      step2: {
        subtitle:
          "Hãy để tâm trí thư thái, tập trung vào câu hỏi rồi chọn {{count}} lá bài.",
      },
      cardCount: "Số lá bài",
      cardCountOption: "{{count}} lá",
      positions: "Các vị trí của trải bài",
      noPositions: "Chưa có vị trí cho trải bài này.",
      questionType: "Chủ đề câu hỏi",
      questionTypes: {
        energy: "Năng lượng",
        love: "Tình cảm",
        career: "Sự nghiệp",
        money: "Tài chính",
      },
      cost: "Chi phí: {{cost}} xu trắng",
      balance: "Xu trắng hiện có: {{balance}}",
      insufficientCoins:
        "Bạn cần tối thiểu {{cost}} xu trắng để tiếp tục. Hãy điểm danh hằng ngày để nhận thêm xu.",
      continue: "Tiếp tục",
      back: "Quay lại",
      saving: "Đang tạo trải bài AI của bạn…",
      result: {
        title: "Kết quả giải bài",
        overview: "Tổng quan",
        advice: "Lời khuyên tổng thể",
        noAnswer: "Đang cập nhật nội dung giải bài.",
        drawAgain: "Rút bài mới",
      },
    },
    aiDeepTarot: {
      parentTitle: "Tarot chuyên sâu",
      common: {
        cardCount: "Số lá bài: {{count}} lá · {{positions}} vị trí",
        cost: "Chi phí: {{cost}} xu đỏ",
        balance: "Xu đỏ hiện có: {{balance}}",
        insufficientCoins: "Bạn cần tối thiểu {{cost}} xu đỏ để tiếp tục.",
        continue: "Tiếp tục",
        back: "Quay lại",
        saving: "Đang tạo trải bài chuyên sâu của bạn…",
      },
      result: {
        title: "Kết quả giải bài chuyên sâu",
        overview: "Tổng quan",
        advice: "Lời khuyên tổng thể",
        noAnswer: "Đang cập nhật nội dung giải bài.",
        drawAgain: "Rút bài mới",
        yourQuestion: "Câu hỏi của bạn:",
        yourOptions: "Các lựa chọn:",
        yourTimeFrame: "Thời hạn:",
      },
      spreads: {
        twelveHouses: {
          title: "Trải bài 12 nhà",
          subtitle:
            "12 lá bài lần lượt ngồi vào từng ngôi nhà, phản ánh năng lượng và trạng thái hiện tại của bạn ở từng khía cạnh.",
          what: {
            title: "12 Nhà trong Tarot là gì?",
            body: "Trong Chiêm tinh, cuộc sống của mỗi người được chia thành 12 mảnh ghép đại diện cho 12 lĩnh vực: từ bản thân, tiền bạc, tình cảm, gia đình cho đến sự nghiệp và tâm linh. Khi chọn trải bài 12 Nhà, các lá Tarot sẽ lần lượt ngồi vào từng ngôi nhà này để phản ánh năng lượng và trạng thái hiện tại của bạn ở từng khía cạnh.",
          },
          why: {
            title: "Trải bài này để làm gì?",
            items: {
              overview:
                'Cung cấp góc nhìn toàn cảnh: Thay vì chỉ trả lời một câu hỏi lẻ (như "Người ấy có thích tôi không?"), trải bài này giúp bạn thấy được bức tranh lớn về mọi mặt trong đời sống.',
              blockage:
                "Tìm ra điểm nghẽn: Nhận diện nhanh lĩnh vực nào đang phát triển thuận lợi và khía cạnh nào đang gặp rắc rối cần bạn tập trung xử lý.",
              forecast:
                "Dự báo năng lượng: Giúp bạn chuẩn bị tâm lý và hướng đi phù hợp cho các sự kiện sắp tới.",
            },
          },
          when: {
            title: "Khi nào bạn nên xem 12 Nhà?",
            items: {
              milestone:
                "Vào các cột mốc mới: Dịp đầu năm mới, sinh nhật, hoặc khởi đầu một chu kỳ mới trong cuộc sống.",
              lost: "Khi mất phương hướng: Bạn cảm thấy mọi thứ không ổn nhưng không chỉ ra được cụ thể vấn đề nằm ở đâu (là do công việc, tình cảm, hay sức khỏe tinh thần).",
              selfReview:
                "Khi muốn đánh giá lại bản thân: Dành cho những lúc bạn muốn dừng lại, soi rọi lại toàn bộ cuộc sống để lên kế hoạch cân bằng lại mọi thứ.",
            },
          },
          positions: {
            title: "12 ngôi nhà trong trải bài của bạn",
            hint: "Mỗi lá bài bạn chọn sẽ được giải nghĩa theo đúng ngôi nhà tương ứng.",
          },
          position: {
            "house-1": "Nhà 1 · Bản thân & danh tính",
            "house-2": "Nhà 2 · Tiền bạc & giá trị bản thân",
            "house-3": "Nhà 3 · Tư duy & giao tiếp",
            "house-4": "Nhà 4 · Gia đình & cội nguồn",
            "house-5": "Nhà 5 · Sáng tạo & niềm vui",
            "house-6": "Nhà 6 · Sức khỏe & đời sống hằng ngày",
            "house-7": "Nhà 7 · Đối tác & hôn nhân",
            "house-8": "Nhà 8 · Thay đổi & thân mật",
            "house-9": "Nhà 9 · Niềm tin & mở rộng",
            "house-10": "Nhà 10 · Sự nghiệp & danh tiếng",
            "house-11": "Nhà 11 · Cộng đồng & mục tiêu chung",
            "house-12": "Nhà 12 · Tiềm thức & nội tâm",
          },
          draw: {
            subtitle:
              "Hãy để tâm trí thư thái, tập trung vào câu hỏi của bạn rồi chọn đủ 12 lá bài — mỗi lá sẽ đi vào một ngôi nhà theo thứ tự bạn rút.",
          },
        },
        twelveMonths: {
          title: "Trải bài 12 tháng",
          subtitle:
            "12 lá bài lần lượt ngồi vào 12 tháng liên tiếp, phản ánh năng lượng và diễn biến của bạn trong từng tháng sắp tới.",
          what: {
            title: "Trải bài 12 tháng là gì?",
            body: "Trong trải bài 12 tháng, 12 lá bài được rút ra sẽ tương ứng với 12 tháng liên tiếp tính từ tháng ngay sau khi bạn trải bài. Tháng đầu tiên là tháng kế tiếp, tháng cuối cùng là cùng tháng đó của năm sau, tạo thành một chu kỳ 12 tháng trọn vẹn để bạn lên kế hoạch cho cả năm tới.",
          },
          why: {
            title: "Trải bài này để làm gì?",
            items: {
              forecast:
                "Dự báo theo từng tháng: Thấy rõ năng lượng của từng tháng sẽ tăng hay giảm, thay vì một dự báo chung chung cho cả năm.",
              timing:
                "Chọn đúng thời điểm: Biết tháng nào nên bắt đầu dự án, ký kết, ứng tuyển hoặc nghỉ ngơi để giảm rủi ro.",
              prepare:
                "Chuẩn bị tinh thần: Chuẩn bị sẵn tinh thần và nguồn lực cho những tháng được báo là khó khăn.",
            },
          },
          when: {
            title: "Khi nào bạn nên xem 12 tháng?",
            items: {
              milestone:
                "Khi bước vào một năm mới hoặc một chu kỳ mới: Đầu năm, sinh nhật, hoặc khi bạn muốn lên kế hoạch dài hạn.",
              decision:
                "Khi phải đưa ra quyết định lớn: Chuyển việc, đầu tư, khởi nghiệp, hoặc thay đổi mối quan hệ.",
              quiet:
                "Khi muốn nhìn trước một năm: Dành cho lúc bạn cần sự chắc chắn thay vì phản ứng theo từng sự kiện.",
            },
          },
          positions: {
            title: "12 tháng trong trải bài của bạn",
            hint: "Mỗi lá bài bạn chọn sẽ được giải nghĩa cho đúng tháng tương ứng.",
          },
          preview: {
            title: "Bạn sẽ xem 12 tháng nào?",
            hint: "Tháng đầu tiên là tháng ngay sau tháng bạn trải bài, tháng cuối cùng là cùng tháng đó của năm sau.",
            currentMonth: "Tháng trải bài: {{month}}",
            range: "Tháng 1 · {{first}} → Tháng 12 · {{last}}",
          },
          monthThemes: {
            "month-1": "Khởi đầu, mở màn, năng lượng mới",
            "month-2": "Tiến triển sớm, điều chỉnh cho quen",
            "month-3": "Tăng tốc, kết quả đầu tiên",
            "month-4": "Ổn định, củng cố quý đầu",
            "month-5": "Mở rộng, niềm vui, sáng tạo & tình cảm",
            "month-6": "Cân bằng, nhịp sống, sức khỏe",
            "month-7": "Đối tác, hợp tác, cam kết",
            "month-8": "Thay đổi sâu, tài nguyên chung",
            "month-9": "Tăng trưởng, học tập, mở rộng tầm nhìn",
            "month-10": "Đỉnh cao sự nghiệp, danh tiếng",
            "month-11": "Cộng đồng, bạn bè, mục tiêu chung",
            "month-12": "Khép lại chu kỳ, tích hợp bài học",
          },
          draw: {
            subtitle:
              "Hãy để tâm trí thư thái, tập trung vào chu kỳ 12 tháng tới rồi chọn đủ 12 lá bài — mỗi lá sẽ đi vào một tháng theo thứ tự bạn rút.",
          },
        },
        crossroads: {
          title: "Trải bài Ngã rẽ",
          subtitle:
            "Hai hoặc nhiều con đường đang mở ra trước bạn? Trải bài này giúp so sánh từng lựa chọn để bạn thấy rõ con đường nào phù hợp nhất.",
          what: {
            title: "Trải bài Ngã rẽ là gì?",
            body: "Trải bài Ngã rẽ là một trải bài so sánh: mỗi lựa chọn sẽ được xem qua 3 khía cạnh (Năng lượng hiện tại, Sự phát triển, Kết quả) để bạn thấy rõ cả ưu điểm và rủi ro của từng con đường, rồi nhận lời khuyên tổng thể từ một lá bài kết luận.",
          },
          why: {
            title: "Trải bài này để làm gì?",
            items: {
              compare:
                "So sánh rõ ràng: Thay vì phân tích lẻ tẻ từng lựa chọn, bạn sẽ thấy chúng được đặt cạnh nhau để dễ so sánh.",
              clarify:
                "Làm rõ ưu – nhược: Mỗi con đường đều có mặt được và mất đi; trải bài này giúp bạn nhìn thẳng vào chúng mà không bị cảm xúc che lấp.",
              direction:
                "Tìm hướng đi phù hợp: Lá bài kết luận sẽ đưa ra lời khuyên thực tế, giúp bạn đưa ra quyết định với ít hối tiếc hơn.",
            },
          },
          when: {
            title: "Khi nào bạn nên xem Ngã rẽ?",
            items: {
              career:
                "Chuyển việc: Ở lại hay nhảy sang công ty mới, hay mở công ty riêng?",
              life: "Cuộc sống & tình cảm: Chọn nơi sinh sống, tiếp tục hay kết thúc một mối quan hệ, hay bắt đầu điều gì mới?",
              timing:
                "Quyết định cần thời hạn: Khi bạn đang phân vân giữa hai đến bốn lựa chọn và cần một hướng dẫn rõ ràng.",
            },
          },
          guide: {
            title: "Cách đọc trải bài Ngã rẽ",
            body: 'Mỗi lựa chọn sẽ có 3 lá bài theo thứ tự: Năng lượng hiện tại, Sự phát triển, Kết quả. Lá bài cuối cùng là "Tóm tắt & lời khuyên" — lá này không thuộc về bất kỳ lựa chọn nào, mà phản ánh bức tranh tổng thể và hướng dẫn bạn đưa ra quyết định.',
          },
          options: {
            title: "Lựa chọn đang phân vân",
            hint: "Bạn đang cân nhắc giữa bao nhiêu lựa chọn? Tối thiểu 2, tối đa 4. Hãy viết ngắn gọn, rõ ràng (mỗi lựa chọn tối đa 100 ký tự).",
            label: "Lựa chọn {{index}}",
            placeholder: "VD: Ở lại công ty hiện tại",
            add: "Thêm lựa chọn",
            remove: "Xoá lựa chọn",
          },
          question: {
            title: "Câu hỏi của bạn",
            hint: "Hãy diễn đạt câu hỏi của bạn một cách rõ ràng nhất có thể (tối đa 500 ký tự).",
            placeholder:
              "Ví dụ: Tôi nên chọn con đường nào để phát triển sự nghiệp lâu dài?",
          },
          timeFrame: {
            title: "Thời hạn quyết định",
            hint: "Nếu bạn muốn có góc nhìn về thời gian (không bắt buộc), hãy chọn khung thời gian phù hợp nhất.",
            none: "Không chỉ định",
          },
          timeFrames: {
            now: "Ngay bây giờ (quyết định cấp bách)",
            oneToThreeMonths: "1–3 tháng tới",
            overSixMonths: "Hơn 6 tháng tới",
          },
          aspects: {
            current: "Năng lượng hiện tại",
            evolution: "Sự phát triển",
            outcome: "Kết quả",
          },
          summaryLabel: "Tóm tắt & lời khuyên",
          draw: {
            subtitle:
              "Hãy để tâm trí thư thái, tập trung vào câu hỏi và các lựa chọn của bạn. Mỗi lựa chọn sẽ có 3 lá bài, tiếp theo là lá bài tổng kết.",
          },
          errors: {
            tooFewOptions: "Cần ít nhất 2 lựa chọn để so sánh.",
            tooManyOptions: "Chỉ được tối đa 4 lựa chọn.",
            duplicateOptions: "Các lựa chọn không được trùng lặp.",
            emptyOption: "Mỗi lựa chọn không được để trống.",
            optionTooLong: "Mỗi lựa chọn không được vượt quá 100 ký tự.",
            questionEmpty: "Vui lòng nhập câu hỏi của bạn.",
            questionTooLong: "Câu hỏi không được vượt quá 500 ký tự.",
          },
        },
      },
    },
    library: {
      title: "Kho bài Tarot",
      subtitle: "Tất cả 78 lá bài cùng ý nghĩa xuôi & ngược",
      tabMajor: "Bộ Ẩn Chính",
      tabMinor: "Bộ Ẩn Phụ",
      tabWands: "Gậy",
      tabCups: "Cốc",
      tabSwords: "Kiếm",
      tabPentacles: "Tiền",
      meaning: "Ý nghĩa của {{card}} · {{orientation}}",
    },
    history: {
      parentTitle: "Lich sử trải bài",
      title: "Lịch sử 1 lá",
      subtitle: "Xem lại các suy nghĩ và góc nhìn vũ trụ đã qua",
      empty: "Chưa có lượt trải bài nào",
      emptyButton: "Rút 1 lá bài",
      deleteDescription:
        "Trải bài này sẽ bị xóa vĩnh viễn. Bạn có chắc chắn muốn xóa không?",
      deleteTitle: "Xóa lượt trải bài này?",
      deleteConfirm: "Xóa lượt trải bài",
      deleteSuccess: "Đã xóa lượt trải bài",
    },
    historyAiTarot: {
      title: "Lịch sử AI Tarot",
      subtitle: "Xem lại các bài giải AI và góc nhìn vũ trụ đã qua",
      empty: "Chưa có bài giải AI nào",
      deleteTitle: "Xóa bài giải AI này?",
      deleteDescription:
        "Bài giải AI này sẽ bị xóa vĩnh viễn. Bạn có chắc chắn muốn xóa không?",
      deleteConfirm: "Xóa bài giải",
      deleteSuccess: "Đã xóa bài giải AI",
      emptyButton: "Đi tới AI Tarot",
    },
    historyAiDeepTarot: {
      title: "Lịch sử Tarot chuyên sâu",
      subtitle: "Xem lại các trải bài chuyên sâu đã qua",
      empty: "Chưa có trải bài chuyên sâu nào",
      deleteTitle: "Xóa trải bài này?",
      deleteDescription:
        "Trải bài chuyên sâu này sẽ bị xóa vĩnh viễn. Bạn có chắc chắn muốn xóa không?",
      deleteConfirm: "Xóa trải bài",
      deleteSuccess: "Đã xóa trải bài chuyên sâu",
      emptyButton: "Đi tới Tarot chuyên sâu",
    },
    login: {
      title: "Đăng nhập",
      heading: "Mở khóa trải nghiệm Tarot",
      subtitle:
        "Đăng nhập để lưu giữ thông điệp và kết nối sâu sắc hơn với năng lượng vũ trụ.",
      welcomeTitle: "Chào mừng bạn quay lại",
      welcomeSubtitle: "Đăng nhập nhanh chóng bằng tài khoản Google.",
      googleSignIn: "Đăng nhập với Google",
      googleLoginError: "Đăng nhập Google thất bại. Vui lòng thử lại.",
      benefit: {
        ai: {
          title: "Giải bài chuyên sâu cùng AI",
          description:
            "Nhận luận giải cá nhân hóa theo từng câu hỏi và bối cảnh tâm lý của bạn.",
        },
        history: {
          title: "Lưu trữ lịch sử trải bài",
          description:
            "Xem lại toàn bộ các lá bài đã rút và hành trình năng lượng theo thời gian.",
        },
        daily: {
          title: "Thống kê năng lượng hàng ngày",
          description:
            "Nhận thông điệp Tarot đầu ngày và đề xuất cân bằng cảm xúc.",
        },
      },
    },
    wallet: {
      title: "Ví của tôi",
      subtitle:
        "Theo dõi xu trắng và xu đỏ của bạn. Xu trắng từng đợt sẽ hết hạn sau một khoảng thời gian, hãy chú ý hạn dùng.",
      batchesTitle: "Các đợt xu trắng",
      batchesSubtitle:
        "Phần xu còn lại trong một đợt sẽ bị mất khi đợt hết hạn. Danh sách xếp theo hạn dùng, đợt gần hết hạn hiện trước.",
      empty: "Bạn chưa có đợt xu trắng nào",
      colAmount: "Số xu gốc",
      colRemaining: "Còn lại",
      colExpiresAt: "Hết hạn",
      daysLeft: "Còn {{days}} ngày",
      expiresToday: "Hết hạn hôm nay",
      convertTitle: "Đổi xu đỏ sang xu trắng",
      convertSubtitle:
        "1 xu đỏ = 2 xu trắng. Số xu trắng nhận được sẽ được cộng thành một đợt mới.",
      convertRedCoins: "Số xu đỏ cần đổi",
      convertYouReceive: "Bạn sẽ nhận được",
      convertButton: "Đổi",
      convertSuccess: "Đã đổi {{redCoins}} xu đỏ thành {{whiteCoins}} xu trắng",
      convertExceedsBalance: "Bạn chỉ có {{balance}} xu đỏ",
    },
    shop: {
      title: "Cửa hàng",
      subtitle:
        "Mua xu đỏ qua PayOS để mở khóa thêm các lượt trải bài Tarot và trải AI.",
      empty: "Hiện chưa có gói nào để mua",
      loadingPackages: "Đang tải các gói",
      packageRedCoins: "xu đỏ",
      packageWhiteCoins: "xu trắng",
      discountBadge: "GIẢM {{percent}}%",
      oldPriceLabel: "Giá gốc",
      buyButton: "Mua",
      checkoutTitle: "Thanh toán",
      checkoutSubtitle:
        "Quét mã QR bên dưới hoặc mở trang PayOS. Trang này sẽ tự động cập nhật khi thanh toán xong.",
      waitingTitle: "Đang chờ thanh toán",
      waitingSubtitle:
        "Quét mã QR bằng ứng dụng ngân hàng, hoặc mở trang thanh toán PayOS để hoàn tất.",
      orderSummary: "Chi tiết đơn hàng",
      autoRefreshing: "Tự động cập nhật",
      amountLabel: "Số tiền",
      redCoinsLabel: "Xu đỏ",
      whiteCoinsLabel: "Xu trắng",
      bonusCoinsLabel: "Xu trắng thưởng",
      orderCodeLabel: "Mã đơn hàng",
      qrTitle: "Quét mã để thanh toán",
      qrUnavailable:
        "Không tìm thấy mã QR cho đơn hàng này. Vui lòng quay lại cửa hàng và tạo đơn mới.",
      openCheckout: "Mở trang thanh toán PayOS",
      checkAgain: "Kiểm tra lại",
      backToShop: "Quay lại cửa hàng",
      pollHint:
        "Hãy giữ tab này khi đang thanh toán \u2014 trạng thái đơn hàng sẽ tự làm mới.",
      paidTitle: "Thanh toán thành công",
      paidSubtitle: "{{redCoins}} xu đỏ đã được cộng vào ví của bạn.",
      paidSubtitleBonus:
        "{{redCoins}} xu đỏ và {{whiteCoins}} xu trắng thưởng đã được cộng vào ví của bạn.",
      paidAt: "Đã thanh toán lúc {{time}}",
      goWallet: "Đi tới ví",
      buyMore: "Mua thêm",
      failedTitle: "Thanh toán chưa hoàn tất",
      status: {
        pending: "Đang chờ thanh toán",
        paid: "Đã thanh toán",
        cancelled: "Đơn hàng đã bị hủy.",
        expired: "Đơn hàng đã hết hạn. Vui lòng tạo đơn mới.",
        failed: "Thanh toán thất bại. Vui lòng thử lại.",
      },
    },
    admin: {
      title: "Quản trị",
      backToSite: "Về trang chính",
      statistics: {
        title: "Thống kê trải bài",
        subtitle:
          "Tổng hợp số lượng trải bài từ khách và thành viên, phân loại theo AI Tarot.",
        guest: "Lượt trải khách",
        registered: "Lượt trải thành viên",
        ai: "Lượt trải AI Tarot",
        breakdownTitle: "Phân loại AI Tarot",
        questionType: "Chủ đề",
        cardCount: "Số lá",
        count: "Số lượt",
        empty: "Chưa có lượt trải AI Tarot nào",
      },
      shopPackages: {
        title: "Gói cửa hàng",
        subtitle:
          "Quản lý các gói xu đỏ hiển thị trong cửa hàng, kể cả các gói đang tắt.",
        addButton: "Thêm gói",
        empty: "Chưa có gói nào",
        editAction: "Sửa",
        deleteAction: "Xóa",
        createSuccess: "Đã thêm gói mới",
        updateSuccess: "Đã cập nhật gói",
        deleteSuccess: "Đã xóa gói",
        table: {
          code: "Mã gói",
          redCoins: "Xu đỏ",
          whiteCoins: "Xu trắng",
          oldPrice: "Giá gốc",
          price: "Giá bán",
          status: "Trạng thái",
          enabled: "Đang bán",
          disabled: "Đã tắt",
          actions: "Hành động",
        },
        form: {
          createTitle: "Thêm gói",
          editTitle: "Sửa gói",
          code: "Mã gói",
          redCoins: "Xu đỏ",
          whiteCoins: "Xu trắng thưởng",
          oldPrice: "Giá gốc (VND)",
          price: "Giá bán (VND)",
          isEnabled: "Đang bán",
          saveButton: "Lưu",
          codeRequired: "Vui lòng nhập mã gói",
          codeMax: "Mã gói tối đa 50 ký tự",
          required: "Vui lòng nhập giá trị",
          nonNegative: "Giá trị không được âm",
          pricePositive: "Giá bán phải lớn hơn 0",
        },
        delete: {
          title: "Xóa gói",
          description:
            'Bạn có chắc muốn xóa gói "{{code}}"? Gói sẽ bị ẩn khỏi cửa hàng; bạn có thể tạo lại với cùng mã.',
          confirm: "Xóa",
        },
      },
      aiTarotSettings: {
        title: "Cấu hình AI Tarot",
        subtitle:
          "Quản lý các trải bài và chủ đề câu hỏi dùng cho tính năng AI Tarot.",
        tabs: {
          readingCounts: "Trải bài",
          readingTypes: "Chủ đề",
        },
        delete: {
          confirm: "Xóa",
        },
        readingCounts: {
          description:
            "Số lá, chi phí xu trắng, độ dài và vị trí của từng trải bài.",
          addButton: "Thêm trải bài",
          empty: "Chưa có trải bài nào",
          editAction: "Sửa",
          deleteAction: "Xóa",
          createSuccess: "Đã thêm trải bài",
          updateSuccess: "Đã cập nhật trải bài",
          deleteSuccess: "Đã xóa trải bài",
          table: {
            cardCount: "Số lá",
            whiteCoins: "Xu trắng",
            wordRange: "Số từ",
            status: "Trạng thái",
            enabled: "Đang bật",
            disabled: "Đã tắt",
            actions: "Hành động",
            positionsEn: "Vị trí (EN)",
            positionsVi: "Vị trí (VI)",
          },
          form: {
            createTitle: "Thêm trải bài",
            editTitle: "Sửa trải bài",
            cardCount: "Số lá",
            whiteCoins: "Xu trắng",
            minWords: "Số từ tối thiểu",
            maxWords: "Số từ tối đa",
            positionsEn: "Vị trí (EN)",
            positionsVi: "Vị trí (VI)",
            positionsHint:
              "Mỗi dòng là một vị trí, theo thứ tự rút bài. Số dòng phải bằng số lá.",
            positionsCount: "Cần đúng {{cardCount}} vị trí",
            isEnabled: "Đang bật",
            saveButton: "Lưu",
            required: "Vui lòng nhập giá trị",
            cardCountPositive: "Số lá phải lớn hơn 0",
            nonNegative: "Giá trị không được âm",
            minWordsPositive: "Số từ phải lớn hơn 0",
            maxWordsMin: "Số từ tối đa phải lớn hơn hoặc bằng số từ tối thiểu",
          },
          delete: {
            title: "Xóa trải bài",
            description:
              "Bạn có chắc muốn xóa trải bài {{cardCount}} lá? Bạn có thể tạo lại với cùng số lá.",
          },
        },
        readingTypes: {
          description: "Mã chủ đề và tên hiển thị theo từng ngôn ngữ.",
          addButton: "Thêm chủ đề",
          empty: "Chưa có chủ đề nào",
          editAction: "Sửa",
          deleteAction: "Xóa",
          createSuccess: "Đã thêm chủ đề",
          updateSuccess: "Đã cập nhật chủ đề",
          deleteSuccess: "Đã xóa chủ đề",
          table: {
            code: "Mã chủ đề",
            nameEn: "Tên (EN)",
            nameVi: "Tên (VI)",
            status: "Trạng thái",
            enabled: "Đang bật",
            disabled: "Đã tắt",
            actions: "Hành động",
          },
          form: {
            createTitle: "Thêm chủ đề",
            editTitle: "Sửa chủ đề",
            code: "Mã chủ đề",
            nameEn: "Tên (EN)",
            nameVi: "Tên (VI)",
            isEnabled: "Đang bật",
            saveButton: "Lưu",
            codeRequired: "Vui lòng nhập mã chủ đề",
            codeMax: "Mã chủ đề tối đa 20 ký tự",
            nameRequired: "Vui lòng nhập tên chủ đề",
            nameMax: "Tên chủ đề tối đa 100 ký tự",
          },
          delete: {
            title: "Xóa chủ đề",
            description:
              'Bạn có chắc muốn xóa chủ đề "{{code}}"? Bạn có thể tạo lại với cùng mã.',
          },
        },
      },
    },
  },
} as const;
