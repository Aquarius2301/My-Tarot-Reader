export const enPages = {
  page: {
    notFound: {
      title: "Page not found",
      description: "The page you are looking for does not exist or has moved.",
      backHome: "Back to home",
      goBack: "Go back",
    },
    home: {
      title: "Home page",
      heroTitle: "Welcome to My Tarot Reader",
      heroTitleHighlight:
        "Listen to the Messages From The Universe & the Cards",
      heroDescription:
        "Decode your destiny, love, and career with AI-powered Tarot analysis.",
      heroDescription2:
        "Get accurate answers and soul-healing advice instantly.",
      heroDrawCard: "Draw a Card Today",
      heroUpgradePro: "Upgrade to PRO",
      heroLoginNow: "Login Now",
      streakTitle: "Daily check-in",
      streakCycle: "Cycle",
      streakSubtitle:
        "Check in every day to earn white coins and keep your energy streak alive",
      streakCurrentStreak: "Current consecutive streak",
      streakLongestStreak: "My record",
      streakNextReward: "Next reward",
      streakDays: "days",
      streakCoins: "coins",
      streakCheckIn: "Check in",
      streakCheckedInToday: "Checked in today",
      streakCheckInSuccess: "Check-in successful",
      streakReward: "Today's reward",
      streakSaverUsed: "Streak saver used this month",
      streakSaverAvailable: "Streak saver available this month",
      streakSaverResetIn: "Resets in {{days}} days (00:00 on the 1st, VN time)",
      streakSaverDescription:
        "Usable when streak reaches day 2, auto-used when missing a day",
      streakDay1: "Day 1",
      streakDay2: "Day 2",
      streakDay3: "Day 3",
      streakDay4: "Day 4",
      streakDay5: "Day 5",
      streakDay6: "Day 6",
      streakDay7: "Day 7",
      liveFeedTitle: "Live feed",
      liveFeedEmpty: "No recent activity yet.",
      liveFeedDraw: "Someone just drew a Tarot card.",
      liveFeedDrawWithCard: "Someone just drew {{card}} ({{orientation}}).",
      liveFeedAiTarot: "Someone just completed an AI Tarot reading.",
      liveFeedDeepTarot: "Someone just completed an AI Deep Tarot reading.",
      liveFeedDeepTarotWithSpread:
        "Someone just completed an AI Deep Tarot reading: {{spread}}.",
    },
    tarot: {
      parentTitle: "Draw Tarot cards",
      title: "Draw 1 card",
      subTitle:
        "Clear your mind, focus on your question, then choose a single card.",
      yourCard: "Your card",
      upright: "Upright",
      reversed: "Reversed",
      drawAgain: "Draw again",
      saving: "Saving your card…",
      cooldown:
        "<strong>Your next draw will be available in {{hours}} hours {{minutes}} minutes. <btn>Log in now</btn> to draw more cards.</strong>",
    },
    aiTarot: {
      title: "AI Tarot",
      subTitle:
        "Get a personalized Tarot reading based on your question and the energy of the universe.",
      step2: {
        subtitle:
          "Clear your mind, focus on your question, then select {{count}} cards.",
      },
      cardCount: "Number of cards",
      cardCountOption: "{{count}} cards",
      positions: "Spread positions",
      noPositions: "No positions for this spread yet.",
      questionType: "Question topic",
      questionTypes: {
        energy: "Energy",
        love: "Love",
        career: "Career",
        money: "Money",
      },
      cost: "Cost: {{cost}} white coins",
      balance: "Your balance: {{balance}} white coins",
      insufficientCoins:
        "You need at least {{cost}} white coins to continue. Check in daily to earn more.",
      continue: "Continue",
      back: "Back",
      saving: "Creating your AI reading…",
      result: {
        title: "Reading result",
        overview: "Overview",
        advice: "Overall advice",
        noAnswer: "The reading content is being updated.",
        drawAgain: "Draw again",
      },
    },
    aiDeepTarot: {
      parentTitle: "Deep tarot",
      common: {
        cardCount: "{{count}} cards · {{positions}} positions",
        cost: "Cost: {{cost}} red coins",
        balance: "Your balance: {{balance}} red coins",
        insufficientCoins: "You need at least {{cost}} red coins to continue.",
        continue: "Continue",
        back: "Back",
        saving: "Creating your deep tarot reading…",
      },
      result: {
        title: "Deep tarot reading result",
        overview: "Overview",
        advice: "Overall advice",
        noAnswer: "The reading content is being updated.",
        drawAgain: "Draw again",
        yourQuestion: "Your question:",
        yourOptions: "Your options:",
        yourTimeFrame: "Timeframe:",
      },
      spreads: {
        twelveHouses: {
          title: "12 houses spread",
          subtitle:
            "12 cards settle into the twelve houses one by one, reflecting the energy and the current state of every area of your life.",
          what: {
            title: "What are the 12 Houses in Tarot?",
            body: "In astrology, a person's life is divided into 12 pieces representing 12 areas: from the self, money and love to family, career and spirituality. With the 12 Houses spread, the tarot cards take their seat in each house in turn to reflect the energy and the current state of that area of your life.",
          },
          why: {
            title: "What is this spread for?",
            items: {
              overview:
                'A complete point of view: instead of answering a single isolated question (like "Do they like me?"), this spread shows you the big picture of every side of life.',
              blockage:
                "Find the bottleneck: quickly spot which area is growing well and which one is stuck and needs your attention.",
              forecast:
                "Forecast the energy: help you prepare mentally and choose the right direction for what is coming.",
            },
          },
          when: {
            title: "When should you look at the 12 Houses?",
            items: {
              milestone:
                "At a new milestone: the start of a new year, your birthday, or the beginning of a new cycle in life.",
              lost: "When you feel directionless: everything feels off but you cannot pin down what is actually wrong (work, love, or your mental health).",
              selfReview:
                "When you want to reassess yourself: for the moments when you want to pause, look back at your whole life and plan a more balanced way forward.",
            },
          },
          positions: {
            title: "The twelve houses in your spread",
            hint: "Every card you pick will be interpreted in the light of its house.",
          },
          position: {
            "house-1": "House 1 · Self and identity",
            "house-2": "House 2 · Money and personal values",
            "house-3": "House 3 · Mind and communication",
            "house-4": "House 4 · Home and family",
            "house-5": "House 5 · Creativity and joy",
            "house-6": "House 6 · Health and daily routine",
            "house-7": "House 7 · Partnership and marriage",
            "house-8": "House 8 · Transformation and intimacy",
            "house-9": "House 9 · Belief and expansion",
            "house-10": "House 10 · Career and reputation",
            "house-11": "House 11 · Community and shared goals",
            "house-12": "House 12 · Subconscious and retreat",
          },
          draw: {
            subtitle:
              "Clear your mind, focus on your question, then pick all 12 cards — each one fills a house in the order you draw it.",
          },
        },
        twelveMonths: {
          title: "12 months spread",
          subtitle:
            "12 cards settle into 12 consecutive months, reflecting the energy and the changes waiting for you month by month.",
          what: {
            title: "What is the 12 months spread?",
            body: "In the 12 months spread, the 12 cards you draw map onto 12 consecutive months starting from the month right after you draw. The first month is the next one, and the last month is that same month of the following year, forming a full 12-month cycle you can plan the whole year around.",
          },
          why: {
            title: "What is this spread for?",
            items: {
              forecast:
                "A month-by-month forecast: see clearly which months carry rising energy and which ones are heavy, instead of one vague prediction for the entire year.",
              timing:
                "Pick the right moment: know which month to start a project, sign a deal, apply for a role, or rest, so you take fewer risks.",
              prepare:
                "Prepare yourself: get your energy and resources ready for the months that are flagged as difficult.",
            },
          },
          when: {
            title: "When should you look at the 12 months?",
            items: {
              milestone:
                "As a new year or a new cycle begins: the start of the year, your birthday, or when you want to plan ahead for the long run.",
              decision:
                "When facing a big decision: a job change, an investment, starting a business, or a relationship shift.",
              quiet:
                "When you want a glimpse of the whole year: for the times you need certainty instead of reacting event by event.",
            },
          },
          positions: {
            title: "The twelve months in your spread",
            hint: "Every card you pick will be interpreted for its own calendar month.",
          },
          preview: {
            title: "Which 12 months will I see?",
            hint: "The first month is the month right after you draw, and the last one is that same month of the following year.",
            currentMonth: "Reading month: {{month}}",
            range: "Month 1 · {{first}} → Month 12 · {{last}}",
          },
          monthThemes: {
            "month-1": "Opening moves, new beginnings",
            "month-2": "Early progress, settling in",
            "month-3": "Building momentum, early results",
            "month-4": "Stabilising, consolidating the first quarter",
            "month-5": "Expansion, joy, creativity and romance",
            "month-6": "Mid-year balance, routine, health and service",
            "month-7": "Partnership, cooperation, commitments",
            "month-8": "Transformation, shared resources, deep change",
            "month-9": "Growth, learning, travel, widening horizons",
            "month-10": "Career peak, public standing, ambition realised",
            "month-11": "Community, friends, shared goals and support",
            "month-12": "Closing the cycle, integration, what to carry forward",
          },
          draw: {
            subtitle:
              "Clear your mind, focus on the 12-month cycle ahead, then pick all 12 cards — each one fills a month in the order you draw it.",
          },
        },
        crossroads: {
          title: "Crossroads spread",
          subtitle:
            "Two or more paths are opening up in front of you? This spread compares each option so you can clearly see which one fits you best.",
          what: {
            title: "What is the Crossroads spread?",
            body: "The Crossroads spread is a comparison spread: every option is read through 3 aspects (current energy, how it develops, outcome) so you see both the promise and the risk of each path, and a closing card then gives you the overall advice.",
          },
          why: {
            title: "What is this spread for?",
            items: {
              compare:
                "Side by side: instead of analysing each option in isolation, you see them next to each other and can truly compare them.",
              clarify:
                "Clarify ups and downs: every path has what you gain and what you lose; this spread lets you look straight at both without emotion clouding the view.",
              direction:
                "Find the direction that fits: the closing card gives you practical advice, so you can decide with fewer regrets.",
            },
          },
          when: {
            title: "When should you read the Crossroads?",
            items: {
              career:
                "Changing jobs: stay where you are, move to a new company, or start your own?",
              life: "Life and love: choosing where to live, continuing or ending a relationship, or starting something new?",
              timing:
                "A decision with a deadline: when you are torn between two and four options and need clear guidance.",
            },
          },
          guide: {
            title: "How to read the Crossroads spread",
            body: 'Each option has 3 cards in this order: current energy, how it develops, outcome. The last card is the "Summary & advice" — it belongs to no option, it reflects the whole picture and guides your decision.',
          },
          options: {
            title: "The options you are torn between",
            hint: "How many options are you weighing up? At least 2, at most 4. Keep each one short and clear (100 characters max).",
            label: "Option {{index}}",
            placeholder: "e.g. Stay at my current company",
            add: "Add an option",
            remove: "Remove this option",
          },
          question: {
            title: "Your question",
            hint: "Phrase your question as clearly as you can (500 characters max).",
            placeholder:
              "e.g. Which path should I take to grow my career in the long run?",
          },
          timeFrame: {
            title: "Decision timeframe",
            hint: "If you want a time angle on the reading (optional), pick the timeframe that fits best.",
            none: "Not specified",
          },
          timeFrames: {
            now: "Right now (an urgent decision)",
            oneToThreeMonths: "Within 1–3 months",
            overSixMonths: "More than 6 months away",
          },
          aspects: {
            current: "Current energy",
            evolution: "How it develops",
            outcome: "Outcome",
          },
          summaryLabel: "Summary & advice",
          draw: {
            subtitle:
              "Clear your mind and focus on your question and your options. Each option gets 3 cards, followed by one closing summary card.",
          },
          errors: {
            tooFewOptions: "You need at least 2 options to compare.",
            tooManyOptions: "You can compare at most 4 options.",
            duplicateOptions: "Your options must not repeat.",
            emptyOption: "Each option cannot be empty.",
            optionTooLong: "Each option can be at most 100 characters.",
            questionEmpty: "Please enter your question.",
            questionTooLong: "Your question can be at most 500 characters.",
          },
        },
      },
    },
    library: {
      title: "Tarot card library",
      subtitle: "All 78 cards and their upright & reversed meanings",
      tabMajor: "Major Arcana",
      tabMinor: "Minor Arcana",
      tabWands: "Wands",
      tabCups: "Cups",
      tabSwords: "Swords",
      tabPentacles: "Pentacles",
      meaning: "Meanings of {{card}} · {{orientation}}",
    },
    history: {
      parentTitle: "Your reading history",
      title: "1 card history",
      subtitle: "Review your past reflections and cosmic insights",
      empty: "No readings found yet",
      deleteDescription:
        "This reading will be permanently deleted. Are you sure you want to delete it?",
      deleteTitle: "Delete this reading?",
      deleteConfirm: "Delete reading",
      deleteSuccess: "Reading deleted",
      emptyButton: "Draw a card",
    },
    historyAiTarot: {
      title: "AI Tarot history",
      subtitle: "Review your past AI readings and cosmic insights",
      empty: "No AI readings found yet",
      deleteTitle: "Delete this AI reading?",
      deleteDescription:
        "This AI reading will be permanently deleted. Are you sure you want to delete it?",
      deleteConfirm: "Delete reading",
      deleteSuccess: "AI reading deleted",
      emptyButton: "Go to AI Tarot",
    },
    historyAiDeepTarot: {
      title: "Deep tarot history",
      subtitle: "Review your past deep tarot spreads",
      empty: "No deep tarot readings found yet",
      deleteTitle: "Delete this reading?",
      deleteDescription:
        "This deep tarot reading will be permanently deleted. Are you sure you want to delete it?",
      deleteConfirm: "Delete reading",
      deleteSuccess: "Deep tarot reading deleted",
      emptyButton: "Go to Deep Tarot",
    },
    login: {
      title: "Sign in",
      heading: "Unlock your Tarot experience",
      subtitle:
        "Sign in to preserve your messages and connect more deeply with the energy of the universe.",
      welcomeTitle: "Welcome back",
      welcomeSubtitle: "Sign in quickly with your Google account.",
      googleSignIn: "Sign in with Google",
      googleLoginError: "Google sign-in failed. Please try again.",
      benefit: {
        ai: {
          title: "In-depth readings with AI",
          description:
            "Get personalized interpretations tailored to your questions and psychological context.",
        },
        history: {
          title: "Save your reading history",
          description:
            "Review all the cards you've drawn and your energy journey over time.",
        },
        daily: {
          title: "Daily energy insights",
          description:
            "Receive a daily Tarot message and emotional-balance suggestions.",
        },
      },
    },
    wallet: {
      title: "My Wallet",
      subtitle:
        "Track your white and red coins. White coins in each batch expire after a period, so watch the deadlines.",
      batchesTitle: "White coin batches",
      batchesSubtitle:
        "Coins remaining in a batch are forfeited once it expires. Listed by expiry date, soonest first.",
      empty: "You don't have any white coin batches yet",
      colAmount: "Original amount",
      colRemaining: "Remaining",
      colExpiresAt: "Expires at",
      daysLeft: "{{days}} days left",
      expiresToday: "Expires today",
      convertTitle: "Convert red coins to white coins",
      convertSubtitle:
        "1 red coin = 2 white coins. The white coins you receive are added as a new batch.",
      convertRedCoins: "Red coins to convert",
      convertYouReceive: "You will receive",
      convertButton: "Convert",
      convertSuccess:
        "Converted {{redCoins}} red coins into {{whiteCoins}} white coins",
      convertExceedsBalance: "You only have {{balance}} red coins",
    },
    shop: {
      title: "Shop",
      subtitle:
        "Buy red coins with PayOS to unlock more Tarot readings and AI spreads.",
      empty: "No packages available right now",
      loadingPackages: "Loading shop packages",
      packageRedCoins: "red coins",
      packageWhiteCoins: "white coins",
      discountBadge: "{{percent}}% OFF",
      oldPriceLabel: "Original price",
      buyButton: "Buy",
      checkoutTitle: "Checkout",
      checkoutSubtitle:
        "Pay with the QR code below or open the PayOS page. This page updates automatically once the payment settles.",
      waitingTitle: "Waiting for payment",
      waitingSubtitle:
        "Scan the QR code with your banking app, or open the PayOS checkout page to complete the payment.",
      orderSummary: "Order summary",
      autoRefreshing: "Auto-refreshing",
      amountLabel: "Amount",
      redCoinsLabel: "Red coins",
      whiteCoinsLabel: "White coins",
      bonusCoinsLabel: "Bonus white coins",
      orderCodeLabel: "Order code",
      qrTitle: "Scan to pay",
      qrUnavailable:
        "The QR code for this order is unavailable. Please return to the shop and create a new order.",
      openCheckout: "Open PayOS checkout",
      checkAgain: "Check again",
      backToShop: "Back to shop",
      pollHint:
        "Keep this tab open while paying \u2014 the order status refreshes automatically.",
      paidTitle: "Payment successful",
      paidSubtitle: "{{redCoins}} red coins have been added to your wallet.",
      paidSubtitleBonus:
        "{{redCoins}} red coins and {{whiteCoins}} bonus white coins have been added to your wallet.",
      paidAt: "Paid at {{time}}",
      goWallet: "Go to wallet",
      buyMore: "Buy more",
      failedTitle: "Payment not completed",
      status: {
        pending: "Waiting for payment",
        paid: "Paid",
        cancelled: "The order was cancelled.",
        expired: "The order has expired. Please create a new one.",
        failed: "The payment failed. Please try again.",
      },
    },
    admin: {
      title: "Admin",
      backToSite: "Back to site",
      statistics: {
        title: "Reading statistics",
        subtitle:
          "Aggregated readings from guests and members, broken down by AI Tarot.",
        guest: "Guest readings",
        registered: "Member readings",
        ai: "AI Tarot readings",
        breakdownTitle: "AI Tarot breakdown",
        questionType: "Topic",
        cardCount: "Card count",
        count: "Readings",
        empty: "No AI tarot readings yet",
      },
      shopPackages: {
        title: "Shop packages",
        subtitle:
          "Manage the red-coin packages shown in the shop, including disabled ones.",
        addButton: "Add package",
        empty: "No packages yet",
        editAction: "Edit",
        deleteAction: "Delete",
        createSuccess: "Package created",
        updateSuccess: "Package updated",
        deleteSuccess: "Package deleted",
        table: {
          code: "Code",
          redCoins: "Red coins",
          whiteCoins: "White coins",
          oldPrice: "Original price",
          price: "Price",
          status: "Status",
          enabled: "On sale",
          disabled: "Disabled",
          actions: "Actions",
        },
        form: {
          createTitle: "Add package",
          editTitle: "Edit package",
          code: "Code",
          redCoins: "Red coins",
          whiteCoins: "Bonus white coins",
          oldPrice: "Original price (VND)",
          price: "Price (VND)",
          isEnabled: "On sale",
          saveButton: "Save",
          codeRequired: "Please enter the package code",
          codeMax: "The package code must be at most 50 characters",
          required: "Please enter a value",
          nonNegative: "The value cannot be negative",
          pricePositive: "The price must be greater than 0",
        },
        delete: {
          title: "Delete package",
          description:
            'Are you sure you want to delete the package "{{code}}"? It will be hidden from the shop; you can recreate it with the same code.',
          confirm: "Delete",
        },
      },
      aiTarotSettings: {
        title: "AI Tarot settings",
        subtitle:
          "Manage the spreads and question topics used by the AI Tarot feature.",
        tabs: {
          readingCounts: "Spreads",
          readingTypes: "Topics",
        },
        delete: {
          confirm: "Delete",
        },
        readingCounts: {
          description:
            "Card count, white-coin cost, response length and positions for each spread.",
          addButton: "Add spread",
          empty: "No spreads yet",
          editAction: "Edit",
          deleteAction: "Delete",
          createSuccess: "Spread created",
          updateSuccess: "Spread updated",
          deleteSuccess: "Spread deleted",
          table: {
            cardCount: "Cards",
            whiteCoins: "White coins",
            wordRange: "Word range",
            status: "Status",
            enabled: "Enabled",
            disabled: "Disabled",
            actions: "Actions",
            positionsEn: "Positions (EN)",
            positionsVi: "Positions (VI)",
          },
          form: {
            createTitle: "Add spread",
            editTitle: "Edit spread",
            cardCount: "Card count",
            whiteCoins: "White coins",
            minWords: "Minimum words",
            maxWords: "Maximum words",
            positionsEn: "Positions (EN)",
            positionsVi: "Positions (VI)",
            positionsHint:
              "One position per line, in draw order. The line count must match the card count.",
            positionsCount: "Exactly {{cardCount}} positions are required",
            isEnabled: "Enabled",
            saveButton: "Save",
            required: "Please enter a value",
            cardCountPositive: "The card count must be greater than 0",
            nonNegative: "The value cannot be negative",
            minWordsPositive: "The word count must be greater than 0",
            maxWordsMin:
              "Maximum words must be greater than or equal to minimum words",
          },
          delete: {
            title: "Delete spread",
            description:
              "Are you sure you want to delete the {{cardCount}}-card spread? You can recreate it with the same card count.",
          },
        },
        readingTypes: {
          description: "Topic code plus its localized display names.",
          addButton: "Add topic",
          empty: "No topics yet",
          editAction: "Edit",
          deleteAction: "Delete",
          createSuccess: "Topic created",
          updateSuccess: "Topic updated",
          deleteSuccess: "Topic deleted",
          table: {
            code: "Topic code",
            nameEn: "Name (EN)",
            nameVi: "Name (VI)",
            status: "Status",
            enabled: "Enabled",
            disabled: "Disabled",
            actions: "Actions",
          },
          form: {
            createTitle: "Add topic",
            editTitle: "Edit topic",
            code: "Topic code",
            nameEn: "Name (EN)",
            nameVi: "Name (VI)",
            isEnabled: "Enabled",
            saveButton: "Save",
            codeRequired: "Please enter the topic code",
            codeMax: "The topic code must be at most 20 characters",
            nameRequired: "Please enter the topic name",
            nameMax: "The topic name must be at most 100 characters",
          },
          delete: {
            title: "Delete topic",
            description:
              'Are you sure you want to delete the topic "{{code}}"? You can recreate it with the same code.',
          },
        },
      },
    },
  },
} as const;
