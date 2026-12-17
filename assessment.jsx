
        const { useState, useEffect, useRef } = React;

        const BANK_LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAAAjCAMAAABVTZ33AAAAk1BMVEUAAADWFSIiFxQiFxQiFxQiFxQiFxQiFxQiFxQiFxQiFxQiFxTWFR8iFxQiFxQiFxQiFxQiFxTWFRnWFRnWFRnWFRrWFRnWFRnWFRnWFRnWFRnWFRnWFRnWFRkiFxTWFSTqmn/wtp7fY0j10cD////mjXDxwq7tqI7lfmHcUz7ZLSvicFTbQzP43c/76uH0yrf89PDW66lpAAAAHnRSTlMAwMDwgEAwIGAQ0KBA4FCwkHAW0GAw4KDwkIBQcLDgP2AxAAAGOElEQVRYw+yW2Y7bIBSGqTHeqLeL3hrw7iSO5/2frofF9lgB2lE1UkeaX0ogAgHfWYO+9a0voh8f1i/kUEqbhsbofxP7sH4ilxoQjtBnKCWpa4nE55TC/Z9LCAr0vAiTf4SKaBDu8wI7TUfhylKupUmmTOwgfMy866ahbR9cq52PsW0HPgku5j8R5gqxClN4Ekwo8iigBPmF5Vnaf5V6emw/SK5lsAv4lCIb4UMIPk18HIbx/hSg4TmM88D5LHg3rus6T3ziQrQeQkIIECqVCIVyrJFTxDzfuwMUyYlR4DFrDAbRwjbCeQTCG2M3Lh4TG7d+HR+MDaLv+Z0x0fVCMBifnVichFlzKgQfup+EUmTWvV4EG2krVMe5NieaVYL0mNepJUrb8TkuTGkRI3z6O2cgsXaTcnDfcrnW9XfhIiQnH413gsq6M8NVpN8f+gjLxoRfcJzsuTdS+3Fir6Xdc+LMaFgXZogYZKYcj99bz7mLMNZxlO+eoc7EyaSlDWFKAcGutNGqEaEhqZXpLLvwvgsUkVQNZZheCeftKW5s13h3Ebabx4eIqKgsNGgUSUDiNkWiCGPqCD1QcmRfQcLMFaTlS4ZGyrbFhXB8mwR7JxchVBxXHpqEwAE2N+bOxljrSJaEWewpR5lEOjBdLmyuhHGdvSAD4aYAroSiBU0n4djOgm+bp5bG5X5bEJRwDy1iT+kLJGFF1dRdSWneBLrHOVxYHIQG79DVhxbCTuodoWwgy32ablbCogpMJYMaQkiM0jqq7FEamWobyi9PDwiO8ilNQVSVjG31FlMZDekFT5cAvw87DhKXKF24WNvx9kpY5LslCYor1acNSYFeRDUgvG1X4svCHCH5DTdYz4sw1bGDT7gqJNLIV8Lhr/KQ3bu3RbwQkpMv2S1v2iOxBx9OkCF0ZWtxdNayCC591rXVGp9nlHbvaumjW1yErOuHF0LzVpxI9+GqziWsriel439Bgg7C7DctVrTcIAgEO4AoOEjyA62oGDVpmv//uh4c1FogfQovZjKIt97d7p5ZgJxC3iqJqMieIl6QC9LiYUzlES7jtPR7AsetiLAHQcznUAvApBpOPNqOUxdbqfj296JFVgpdoB1TWMQnCL2SJTnXmNvW1RCeylOE29fjE1219zeXXJVe3HUbpz7NYc00OePhNUbVYLfxkj5HJpGhiqtM1BS30r1jT6LYry0UaxPfW5cg9AbUGIuu7dNszrV5RDMYUVe387TM6OIeg/lH8aUnR5xjSJ3X5xiZiH/XSWcxGuwm1eEmRTTjiUTRIx2zXOn40C/30Y52sGac19s4Tg9z/dgMOG/Qh9t8nx5XY+1s7otBLi0Jndq5Q6Y02YSOioz6k9njPuJu5JrAVRJsMBpFXySakiBsE4TIksasq3UTxnBfrLVX0889/FicaPR+2eFiAGARYXdgf5FyH6fBxkQt+AlLHfb5huOABY+TYF2bRuV8zTl4B/UbISlMwIOfdl2zDbhua7gGioWf6/MJuPKlRUH928Ak3V+ARHCH7BztcgyTH1Jdu7zS9oSST6BA399EmJL+tjWt3ZMOCF/zFQO0vgGPFRc2SFJ8LeJx0zJO5qTV/qauPIwJGVsXAR83KZyaPOHBkq9BiNHvSzMg07TlPcAQDyJ9JuUd0xKHTbQ2DmKSQ9YIfHYVSQcRvuBr4q9gT9/tmE2TgjAMhhNAhaXgbJp+w/j//+VSjePOtnLS2YvvicKheZLQpLnff6fhT7Ef776QS5SoGsNhbqTlGR8eyJWx7t2D/AVC+Aa119j102Ozsh3La8lSMVdUsVsiPHUDXDnFWWOtie1kU0EsBwuMEQKwISTjINCaYxTAsCMEByttKwwATgESm2C2N4WOzdevhOn3xqZn4RnGW5CappvrgZkyzkGMFnIodWqlNRLEwgmek9HKKdas/IKs04aAaonInp3SGxwmS6QdeIzKegPPJITzHiAMTfmp5rLzjftUn4bszAXKSVRKKhNqq1VEm/Ri1ZVwseyT0x62lU7BXgiDVXblXcJpgC6XPXiVzkU/uqO2dmhF7w1CZAcrR3MBxEwIKhoLnjSEBIhue1gWJKuQNMEzzW0+M3rJmn9QLwn9Ph3HnIff8NFHL9IPuaMzkvI9ZZ8AAAAASUVORK5CYII=';
        const CONSULTATION_URL = "https://ecounter.bankchb.com/chb_ecounter/Nurturance";

        const DIMENSIONS = ['財務韌性', '收支健康', '儲蓄與未來準備', '投資風險韌性', '財務合拍與家庭溝通', '財務安全與防詐力'];

        const QUESTIONS = [
    {
        "id": "q1",
        "dim": "財務韌性",
        "text": "如果發生緊急狀況，需要一筆足以因應的支出，你目前的財務準備能力是？",
        "options": [
            {
                "val": 0,
                "label": "A. 幾乎沒有預備金，需要借錢或延後支付"
            },
            {
                "val": 1,
                "label": "B. 有一些存款，但可能不足以支應較大支出"
            },
            {
                "val": 2,
                "label": "C. 已有能支應數個月生活費的備用金"
            },
            {
                "val": 3,
                "label": "D. 已有完整預備金，並會定期檢視與補足"
            }
        ]
    },
    {
        "id": "q2",
        "dim": "財務韌性",
        "text": "如果臨時需要一筆資金，必須申請貸款或融資，你對透過銀行等正規金融機構取得資金的掌握程度是？",
        "options": [
            {
                "val": 0,
                "label": "A. 不清楚有哪些正規借款管道，也不知道如何申請"
            },
            {
                "val": 1,
                "label": "B. 知道可以向銀行等金融機構申請，但不了解申請條件與流程"
            },
            {
                "val": 2,
                "label": "C. 了解申請條件與流程，大致知道自己可申請的貸款或融資方案"
            },
            {
                "val": 3,
                "label": "D. 已確認自身符合申請條件，並有可運用的正規貸款或融資管道"
            }
        ]
    },
    {
        "id": "q3",
        "dim": "財務韌性",
        "text": "假設暫時沒有任何收入，單靠目前可動用的儲蓄，你大約能維持多久的日常生活支出？",
        "options": [
            {
                "val": 0,
                "label": "A. 不到 3 個月"
            },
            {
                "val": 1,
                "label": "B. 3 個月以上，未滿 6 個月"
            },
            {
                "val": 2,
                "label": "C. 6 個月以上，未滿 1 年"
            },
            {
                "val": 3,
                "label": "D. 1 年以上"
            }
        ]
    },
    {
        "id": "q4",
        "dim": "財務韌性",
        "text": "對於存款、信用卡、保險或投資等金融產品與服務，你的了解與使用情況是？",
        "options": [
            {
                "val": 0,
                "label": "A. 不太了解，辦理或使用時主要依賴他人協助"
            },
            {
                "val": 1,
                "label": "B. 知道基本用途，但對費用、使用條件或操作方式仍不太清楚"
            },
            {
                "val": 2,
                "label": "C. 大致了解主要內容、費用與風險，能自行使用熟悉的產品與服務"
            },
            {
                "val": 3,
                "label": "D. 能理解產品內容、費用與風險，並有信心依自身需求正確選擇與使用"
            }
        ]
    },
    {
        "id": "q5",
        "dim": "收支健康",
        "text": "在購買商品或服務前，你通常會怎麼做？",
        "options": [
            {
                "val": 0,
                "label": "A. 通常直接選購，很少比較價格或其他方案"
            },
            {
                "val": 1,
                "label": "B. 偶爾會比較，但多半看到喜歡或促銷就決定"
            },
            {
                "val": 2,
                "label": "C. 通常會比較不同品牌或業者的價格與方案後再決定"
            },
            {
                "val": 3,
                "label": "D. 會仔細比較價格、方案內容及使用限制，再選擇符合需求的選項"
            }
        ]
    },
    {
        "id": "q6",
        "dim": "收支健康",
        "text": "面對房貸、保費、生活費或其他固定支出，你是否能按時支付？",
        "options": [
            {
                "val": 0,
                "label": "A. 常覺得吃緊，偶爾需要借錢周轉"
            },
            {
                "val": 1,
                "label": "B. 大致能支付，但幾乎沒有剩餘"
            },
            {
                "val": 2,
                "label": "C. 能穩定支付，通常還有部分結餘"
            },
            {
                "val": 3,
                "label": "D. 固定支出在可負擔範圍內，並能兼顧儲蓄與未來目標"
            }
        ]
    },
    {
        "id": "q7",
        "dim": "收支健康",
        "text": "你平常對自己或家庭每個月的收入與支出了解多少？",
        "options": [
            {
                "val": 0,
                "label": "A. 不太清楚錢花到哪裡"
            },
            {
                "val": 1,
                "label": "B. 大致知道，但很少整理"
            },
            {
                "val": 2,
                "label": "C. 會定期查看主要收支項目"
            },
            {
                "val": 3,
                "label": "D. 有明確預算，並會依實際情況調整"
            }
        ]
    },
    {
        "id": "q8",
        "dim": "收支健康",
        "text": "你平常的實際支出，能否控制在原先規劃的預算範圍內？",
        "options": [
            {
                "val": 0,
                "label": "A. 尚未設定預算，主要依當下需要支出"
            },
            {
                "val": 1,
                "label": "B. 有設定預算，但實際支出經常超出"
            },
            {
                "val": 2,
                "label": "C. 大多能控制在預算內，偶爾會超出"
            },
            {
                "val": 3,
                "label": "D. 每月支出都能穩定控制在預算範圍內"
            }
        ]
    },
    {
        "id": "q9",
        "dim": "儲蓄與未來準備",
        "text": "每次收入進帳後，你通常會怎麼安排？",
        "options": [
            {
                "val": 0,
                "label": "A. 通常全部用於日常支出"
            },
            {
                "val": 1,
                "label": "B. 有剩餘才存下來"
            },
            {
                "val": 2,
                "label": "C. 通常會先存下一部分"
            },
            {
                "val": 3,
                "label": "D. 有固定比例或自動轉帳的儲蓄安排"
            }
        ]
    },
    {
        "id": "q10",
        "dim": "儲蓄與未來準備",
        "text": "對於退休後的生活品質與所需資金，你目前準備到哪個階段？",
        "options": [
            {
                "val": 0,
                "label": "A. 尚未開始思考"
            },
            {
                "val": 1,
                "label": "B. 有想過退休生活，但沒有具體計畫"
            },
            {
                "val": 2,
                "label": "C. 已開始累積退休資金"
            },
            {
                "val": 3,
                "label": "D. 有明確的退休目標、資金估算與持續投入計畫"
            }
        ]
    },
    {
        "id": "q11",
        "dim": "儲蓄與未來準備",
        "text": "對於購屋、教育或退休生活等長期目標，你目前的資金準備情況是？",
        "options": [
            {
                "val": 0,
                "label": "A. 尚未設定長期目標，也沒有特別準備資金"
            },
            {
                "val": 1,
                "label": "B. 有想過要準備，但尚未開始具體的儲蓄安排"
            },
            {
                "val": 2,
                "label": "C. 已針對長期目標，定期儲蓄或累積資金"
            },
            {
                "val": 3,
                "label": "D. 已設定目標金額與時程，持續累積資金，並定期檢視準備進度"
            }
        ]
    },
    {
        "id": "q12",
        "dim": "儲蓄與未來準備",
        "text": "如果有一天你暫時或長期無法親自處理財務，你目前的安排是？",
        "options": [
            {
                "val": 0,
                "label": "A. 沒有想過這個問題"
            },
            {
                "val": 1,
                "label": "B. 預計交給家人，但沒有討論過細節"
            },
            {
                "val": 2,
                "label": "C. 已和信任的人討論資產管理及重要費用的處理方式"
            },
            {
                "val": 3,
                "label": "D. 我已預先做好法律或信託安排，讓財產能依照自己的意願使用。"
            }
        ]
    },
    {
        "id": "q13",
        "dim": "投資風險韌性",
        "text": "如果有兩種投資選擇，你比較接近哪一種？",
        "options": [
            {
                "val": 0,
                "label": "A. 希望本金幾乎不波動，即使報酬較低"
            },
            {
                "val": 1,
                "label": "B. 可以接受小幅波動，換取稍高報酬"
            },
            {
                "val": 2,
                "label": "C. 可以接受明顯波動，換取較高的長期報酬"
            },
            {
                "val": 3,
                "label": "D. 即使可能大幅虧損，也願意追求高報酬"
            }
        ]
    },
    {
        "id": "q14",
        "dim": "投資風險韌性",
        "text": "如果你的投資短期內下跌 15%，你比較可能怎麼做？",
        "options": [
            {
                "val": 0,
                "label": "A. 很擔心，想立即全部賣出"
            },
            {
                "val": 1,
                "label": "B. 先減少部分投資"
            },
            {
                "val": 2,
                "label": "C. 了解下跌原因，再決定是否調整"
            },
            {
                "val": 3,
                "label": "D. 重新檢視投資條件與自身需求，再依原定策略決策"
            }
        ]
    },
    {
        "id": "q15",
        "dim": "投資風險韌性",
        "text": "在安排投資時，你如何確保不影響家庭日常生活與未來照護需求？",
        "options": [
            {
                "val": 0,
                "label": "A. 沒有特別區分投資與生活資金"
            },
            {
                "val": 1,
                "label": "B. 主要依當下存款狀況決定投入多少"
            },
            {
                "val": 2,
                "label": "C. 會先保留生活費與緊急預備金"
            },
            {
                "val": 3,
                "label": "D. 會依生活、退休、醫療照護及資金使用期限分別安排"
            }
        ]
    },
    {
        "id": "q16",
        "dim": "投資風險韌性",
        "text": "面對不熟悉、但宣稱有較高報酬的金融商品，你通常會？",
        "options": [
            {
                "val": 0,
                "label": "A. 主要依推薦者的說法決定"
            },
            {
                "val": 1,
                "label": "B. 參考親友或網路評價後決定"
            },
            {
                "val": 2,
                "label": "C. 先了解商品內容與可能風險"
            },
            {
                "val": 3,
                "label": "D. 比較報酬、風險、費用、流動性及自身需求後再決策"
            }
        ]
    },
    {
        "id": "q17",
        "dim": "財務合拍與家庭溝通",
        "text": "談到購屋、育兒、退休等未來計畫時，你和家人通常會？",
        "options": [
            {
                "val": 0,
                "label": "A. 很少談，彼此不太知道對方的想法"
            },
            {
                "val": 1,
                "label": "B. 偶爾會談，但方向常不一致"
            },
            {
                "val": 2,
                "label": "C. 大致有共同方向，也會一起討論"
            },
            {
                "val": 3,
                "label": "D. 已有共同目標，並會一起規劃如何達成"
            }
        ]
    },
    {
        "id": "q18",
        "dim": "財務合拍與家庭溝通",
        "text": "如果家中準備進行一筆較大的支出，你和家人通常會？",
        "options": [
            {
                "val": 0,
                "label": "A. 通常由其中一方自行決定"
            },
            {
                "val": 1,
                "label": "B. 支出後才告知另一方"
            },
            {
                "val": 2,
                "label": "C. 通常會事先討論"
            },
            {
                "val": 3,
                "label": "D. 會事先討論金額、必要性與對家庭財務的影響後共同決定"
            }
        ]
    },
    {
        "id": "q19",
        "dim": "財務合拍與家庭溝通",
        "text": "你和家人平常如何安排家庭收入與支出？",
        "options": [
            {
                "val": 0,
                "label": "A. 主要各自安排，很少討論家庭共同開銷"
            },
            {
                "val": 1,
                "label": "B. 有需要時才討論，尚未形成固定的分配方式"
            },
            {
                "val": 2,
                "label": "C. 會共同掌握主要收支，對家庭開銷的分配大致有共識"
            },
            {
                "val": 3,
                "label": "D. 會定期共同規劃預算、儲蓄與重要支出，並依雙方共識執行"
            }
        ]
    },
    {
        "id": "q20",
        "dim": "財務合拍與家庭溝通",
        "text": "談到聊退休生活、照顧家人或資產傳承安排時，你和家人通常會？",
        "options": [
            {
                "val": 0,
                "label": "A. 不太願意談，通常會避開或轉移話題"
            },
            {
                "val": 1,
                "label": "B. 雖然不太自在，但對方提起時仍願意談一些"
            },
            {
                "val": 2,
                "label": "C. 願意一起討論，也能坦誠分享自己的想法"
            },
            {
                "val": 3,
                "label": "D. 樂於交流，也會主動開啟話題、了解彼此的想法"
            }
        ]
    },
    {
        "id": "q21",
        "dim": "財務安全與防詐力",
        "text": "收到「銀行帳戶異常，請點擊連結確認」的簡訊，你會？",
        "options": [
            {
                "val": 0,
                "label": "A. 立即點擊連結確認"
            },
            {
                "val": 1,
                "label": "B. 先看看網站是否像真的"
            },
            {
                "val": 2,
                "label": "C. 不點連結，另外搜尋銀行聯絡方式確認"
            },
            {
                "val": 3,
                "label": "D. 透過銀行官方 App、官網或正式客服管道查證"
            }
        ]
    },
    {
        "id": "q22",
        "dim": "財務安全與防詐力",
        "text": "有人推薦你加入投資群組，聲稱保證獲利、名額有限，你會？",
        "options": [
            {
                "val": 0,
                "label": "A. 先投入一點資金試試"
            },
            {
                "val": 1,
                "label": "B. 先觀察群組其他人的獲利情形"
            },
            {
                "val": 2,
                "label": "C. 查詢投資商品、平台與合法性"
            },
            {
                "val": 3,
                "label": "D. 對保證獲利及限時加入提高警覺，獨立查證後再評估"
            }
        ]
    },
    {
        "id": "q23",
        "dim": "財務安全與防詐力",
        "text": "如果有人要求大額轉帳，或突然要求更改重要資產安排，你會？",
        "options": [
            {
                "val": 0,
                "label": "A. 只要對方是熟人，就可能直接照做"
            },
            {
                "val": 1,
                "label": "B. 確認對方身分後，通常會依其建議辦理"
            },
            {
                "val": 2,
                "label": "C. 會先了解原因並透過其他管道查證"
            },
            {
                "val": 3,
                "label": "D. 會獨立查證、確認意願，必要時尋求專業協助"
            }
        ]
    },
    {
        "id": "q24",
        "dim": "財務安全與防詐力",
        "text": "為了降低資金遭詐騙或被不當動用的風險，你目前設有哪些財務防護措施？",
        "options": [
            {
                "val": 0,
                "label": "A. 尚未想過，也沒有特別設定防護措施"
            },
            {
                "val": 1,
                "label": "B. 知道有風險，但主要靠自己提高警覺，尚未採取具體措施"
            },
            {
                "val": 2,
                "label": "C. 已設定轉帳限額、交易通知，或將日常支出與重要資金分開管理"
            },
            {
                "val": 3,
                "label": "D. 已透過信託等方式，預先設定重要資金的用途與使用條件，讓資金專款專用。"
            }
        ]
    },
    {
        "id": "q25",
        "dim": "未來規劃",
        "text": "退休後，你希望日常生活費如何安排？",
        "options": [
            {
                "val": "A",
                "label": "A. 自己管理，需要時自行提領"
            },
            {
                "val": "B",
                "label": "B. 每月固定撥入生活費，其餘資金另行管理"
            },
            {
                "val": "C",
                "label": "C. 生活費固定領取，醫療與照護費另外支付"
            },
            {
                "val": "D",
                "label": "D. 尚未決定，想了解不同方式"
            }
        ],
        "type": "trust_need"
    },
    {
        "id": "q26",
        "dim": "未來規劃",
        "text": "如果未來需要長期照護，你比較希望如何安排？",
        "options": [
            {
                "val": "A",
                "label": "A. 由家人照顧，預留費用減輕家人負擔"
            },
            {
                "val": "B",
                "label": "B. 留在家中，支付居家照護或看護費用"
            },
            {
                "val": "C",
                "label": "C. 入住合適的機構，持續支付照護費用"
            },
            {
                "val": "D",
                "label": "D. 依當時身體狀況，彈性調整照護方式"
            }
        ],
        "type": "trust_need"
    },
    {
        "id": "q27",
        "dim": "未來規劃",
        "text": "如果未來記憶力或判斷力退化，你希望財務協助如何啟動？",
        "options": [
            {
                "val": "A",
                "label": "A. 等自己提出需要時，再找人協助"
            },
            {
                "val": "B",
                "label": "B. 由家人發現異常後，再討論處理"
            },
            {
                "val": "C",
                "label": "C. 事先約定啟動條件，符合條件時依約協助"
            },
            {
                "val": "D",
                "label": "D. 還不清楚，想先了解有哪些安排"
            }
        ],
        "type": "trust_need"
    },
    {
        "id": "q28",
        "dim": "未來規劃",
        "text": "如果照護費需要由他人協助支付，你希望如何確認款項的使用？",
        "options": [
            {
                "val": "A",
                "label": "A. 交給協助付款的人自行處理"
            },
            {
                "val": "B",
                "label": "B. 由指定親友查看用途與單據"
            },
            {
                "val": "C",
                "label": "C. 由專業機構依約辦理支付，並提供支出紀錄"
            },
            {
                "val": "D",
                "label": "D. 尚不確定，希望有人協助規劃"
            }
        ],
        "type": "trust_need"
    },
    {
        "id": "q29",
        "dim": "未來規劃",
        "text": "完成這次財務健康檢測後，你最希望優先獲得哪方面的專業協助？",
        "options": [
            {
                "val": "A",
                "label": "A. 退休現金流與樂齡安養資金規劃"
            },
            {
                "val": "B",
                "label": "B. 失智風險下的財產管理與保障安排"
            },
            {
                "val": "C",
                "label": "C. 醫療保障、長期照護及相關專業資源"
            },
            {
                "val": "D",
                "label": "D. 家庭財務共識、照顧責任與資產傳承規劃"
            },
            {
                "val": "E",
                "label": "E. 想進一步了解信託如何協助財產管理及專款專用"
            }
        ],
        "type": "trust_need"
    },
    {
        "id": "q30",
        "dim": "基本資料",
        "text": "請問您的性別是？",
        "options": [
            {
                "val": "男",
                "label": "男"
            },
            {
                "val": "女",
                "label": "女"
            },
            {
                "val": "不透露",
                "label": "不透露"
            }
        ],
        "type": "demographic"
    },
    {
        "id": "q31",
        "dim": "基本資料",
        "text": "請問您的年齡是？",
        "options": [
            {
                "val": "18歲以下",
                "label": "18歲以下"
            },
            {
                "val": "18–24歲",
                "label": "18–24歲"
            },
            {
                "val": "25–34歲",
                "label": "25–34歲"
            },
            {
                "val": "35–44歲",
                "label": "35–44歲"
            },
            {
                "val": "45–54歲",
                "label": "45–54歲"
            },
            {
                "val": "55–64歲",
                "label": "55–64歲"
            },
            {
                "val": "65歲以上",
                "label": "65歲以上"
            }
        ],
        "type": "demographic"
    },
    {
        "id": "q32",
        "dim": "基本資料",
        "text": "請問您的家庭年收入大約是？",
        "options": [
            {
                "val": "未滿100萬",
                "label": "未滿100萬"
            },
            {
                "val": "100萬–未滿150萬元",
                "label": "100萬–未滿150萬元"
            },
            {
                "val": "150萬–未滿200萬元",
                "label": "150萬–未滿200萬元"
            },
            {
                "val": "200萬–未滿300萬元",
                "label": "200萬–未滿300萬元"
            },
            {
                "val": "300萬–未滿500萬元",
                "label": "300萬–未滿500萬元"
            },
            {
                "val": "500萬元以上",
                "label": "500萬元以上"
            }
        ],
        "type": "demographic"
    }
];

        const RESULT_FEEDBACK = {
    "text": "完成這次財務健檢，你有哪些收穫？（可複選）",
    "options": [
        {
            "val": "A",
            "label": "A. 更了解自己的財務狀況"
        },
        {
            "val": "B",
            "label": "B. 學到實用的財務觀念"
        },
        {
            "val": "C",
            "label": "C. 更清楚未來的規劃方向"
        },
        {
            "val": "D",
            "label": "D. 更願意和家人討論財務"
        },
        {
            "val": "E",
            "label": "E. 更有動力開始採取行動"
        }
    ]
};

        // 擴充提案資料庫 
        const TRUST_PROPOSALS = {
            '財富管理信託': {
                title: '財富管理信託', tag: '立業期 ｜ 夢想築基',
                desc: '依契約約定專款專用、代為管理與運用，兼顧資產增值與保障。',
                features: ['資產獨立管理', '彈性調整運用', '投資與儲蓄並行', '減輕管理壓力'],
                icon: 'fa-chart-line', color: 'text-[#D96B70]', bg: 'bg-[#FAF3F0]',
                coreSuggestions: [
                    '建立獨立的資產管理架構，確保專款專用',
                    '設定長期財務目標與資金累積計畫',
                    '結合多元理財工具，兼顧增值與防禦',
                    '定期檢視資產水位與市場風險'
                ],
                proServices: [
                    '專人理財與信託諮詢',
                    '客製化資產配置建議',
                    '財務安全評估與目標設定',
                    '投資工具選擇與風險說明'
                ]
            },
            '婚姻信託': {
                title: '婚姻信託', tag: '成家期 ｜ 共築未來',
                desc: '關係可以改變，承諾依然如約。即使婚姻關係改變，也能透過信託定期支付約定的贍養費或扶養費，讓承諾不因關係變動而中斷。',
                features: ['家庭生活費穩定給付', '扶養費專款專用', '減少糾紛與擔憂', '保護基本生活'],
                icon: 'fa-house-user', color: 'text-[#E28565]', bg: 'bg-[#FFF5F3]',
                coreSuggestions: [
                    '預先約定家庭生活與扶養資金的給付規則',
                    '將重要資金交付信託，避免因關係變動遭到挪用',
                    '設置公正客觀的信託監察人協助把關',
                    '建立專款專用的防火牆，保障家庭弱勢方'
                ],
                proServices: [
                    '婚姻信託架構諮詢',
                    '婚姻財產制度與扶養責任說明',
                    '離婚協議與財產分配諮詢方向',
                    '社福資源轉介與單親支持'
                ]
            },
            '撫育信託': {
                title: '撫育信託', tag: '育兒期 ｜ 子女成長',
                desc: '為子女規劃長期理財，儲備未來資金。確保教育及生活資源穩定。',
                features: ['教育基金專款專用', '定期定額生活給付', '防止他人不當挪用', '守護孩子成長'],
                icon: 'fa-baby-carriage', color: 'text-[#D4B229]', bg: 'bg-[#FCF5CA]',
                coreSuggestions: [
                    '盤點子女各階段教育與生活所需資金',
                    '透過信託約定分期給付，防止子女揮霍或遭人詐騙',
                    '結合保險理賠金信託，延續照顧功能',
                    '指定信託監察人，監督資金依約使用於子女身上'
                ],
                proServices: [
                    '撫育信託與子女教育金規劃',
                    '保險金信託銜接諮詢',
                    '未成年人財產保護與法律說明',
                    '子女財務教育觀念建立'
                ]
            },
            '安養信託': {
                title: '安養信託', tag: '安老期 ｜ 熟齡退休',
                desc: '替未來的自己安排退休與醫療生活。適合已進入熟齡階段，希望讓生活資金有秩序、有目的地使用。',
                features: ['退休生活費給付', '醫療與照護支出安排', '資產專款專用', '降低家屬管理壓力'],
                icon: 'fa-hand-holding-heart', color: 'text-[#D96B70]', bg: 'bg-[#FAF3F0]',
                coreSuggestions: [
                    '退休金、存款與保單給付整合進信託架構',
                    '設定固定撥付金額，支應生活與照護所需',
                    '指定受託執行與監察機制，提升使用透明度',
                    '搭配防詐提醒與帳戶安全檢視',
                    '提供後續定期檢視與修約建議'
                ],
                proServices: [
                    '專人安養信託諮詢',
                    '退休與現金流規劃建議',
                    '保險與醫療支援轉介',
                    '家庭溝通與資產安排說明'
                ]
            },
            '安養信託PlUS+': {
                title: '安養信託PlUS+', tag: '安老期 ｜ 智護信託',
                desc: '守護尊嚴及生活自主，減少家庭身心照護及財產管理的爭議。提前安排給付方式，守住照護品質。',
                features: ['失智風險預作安排', '防詐與資產保護', '生活與醫療給付', '長照支出控管'],
                icon: 'fa-brain', color: 'text-[#D4B229]', bg: 'bg-[#FCF5CA]',
                coreSuggestions: [
                    '預先設定失能、失智情境下的資金動用規則',
                    '規劃醫療、照護、看護與安養機構等專用支出',
                    '設置受益人、照顧者與監察人角色',
                    '強化高齡金融安全與資產防火牆',
                    '結合安養信託與家庭傳承討論，建立長期安排'
                ],
                proServices: [
                    '安養信託PlUS+諮詢',
                    '失智風險與高齡財務安全說明',
                    '長照、醫療與社福資源轉介',
                    '法律顧問 / 意定監護 / 照護安排諮詢方向',
                    '家屬溝通與後續追蹤服務'
                ]
            },
            '傳富信託': {
                title: '傳富信託', tag: '續愛期 ｜ 家庭傳承',
                desc: '依您的心意，延續財富與愛。透過專業架構安排，確保資產順利移轉與妥善運用。',
                features: ['資產盤點與整合', '跨代傳承安排', '受益人分配規劃', '稅務與法務諮詢'],
                icon: 'fa-seedling', color: 'text-[#C5A059]', bg: 'bg-[#FDF9F1]',
                coreSuggestions: [
                    '盤點家族總資產與負債，評估傳承分配需求',
                    '利用信託架構設計跨代分配與條件式給付',
                    '預先規劃稅源與保留控制權，避免太早贈與的風險',
                    '結合遺囑信託，確保身後財產依意志精準分配'
                ],
                proServices: [
                    '傳承信託與家族理財諮詢',
                    '稅務顧問與法律專家協作引介',
                    '遺產稅與贈與稅規劃方向說明',
                    '股權與不動產傳承機制討論'
                ]
            }
        };

        const withDeadline = promise => Promise.race([promise, new Promise((_,reject) => setTimeout(() => reject(new Error('連線逾時')), 10000))]);
        const App = () => {
            const [step, setStep] = useState('landing');
            const [answers, setAnswers] = useState({});
            const [currentQIndex, setCurrentQIndex] = useState(0);
            const [lifeStage, setLifeStage] = useState('');
            const [navigationError, setNavigationError] = useState('');
            const answerAdvanceTimerRef = useRef(null);
            const isAdvancingRef = useRef(false);
            const [isSubmitting, setIsSubmitting] = useState(false);
            const submittingRef = useRef(false);
            const [showTransitionScreen, setShowTransitionScreen] = useState(false); 
            
            const [inviteCodeFromUrl, setInviteCodeFromUrl] = useState('');
            const [myCode, setMyCode] = useState('');
            const [partnerCodeInput, setPartnerCodeInput] = useState('');
            const [results, setResults] = useState(null);
            const [partnerResults, setPartnerResults] = useState(null);
            const [compatibilityScore, setCompatibilityScore] = useState(null);
            const [isCheckingPartner, setIsCheckingPartner] = useState(false);
            
            const [loadingMsg, setLoadingMsg] = useState('');
            const [feedbackAnswers, setFeedbackAnswers] = useState([]);
            const [feedbackStatus, setFeedbackStatus] = useState('idle');
            const feedbackSubmittingRef = useRef(false);
            const [assessmentDocId, setAssessmentDocId] = useState('');
            const [assessmentRole, setAssessmentRole] = useState('creator');
            const [isDownloading, setIsDownloading] = useState(false);
            const [isFeedbackDownloadBusy, setIsFeedbackDownloadBusy] = useState(false);
            const [preparedReport, setPreparedReport] = useState(null);
            const preparedReportRef = useRef(null);
            const reportBuildQueueRef = useRef(Promise.resolve());
            const reportObjectUrlsRef = useRef([]);
            const [copyStatusLink, setCopyStatusLink] = useState('複製邀請連結');


            useEffect(() => {
                const urlParams = new URLSearchParams(window.location.search);
                const inviteCode = urlParams.get('code');
                if (inviteCode) {
                    setPartnerCodeInput(inviteCode.toUpperCase());
                    setInviteCodeFromUrl(inviteCode.toUpperCase());
                }
            }, []);

            useEffect(() => { if(step !== 'landing') { const timer = setTimeout(() => { document.getElementById('assessment-root').scrollIntoView({block:'start',behavior:'instant'}); document.querySelector('#assessment-root [data-question-title]')?.focus({preventScroll:true}); }, 25); return () => clearTimeout(timer); } }, [step,currentQIndex,showTransitionScreen]);

            const handleAnswer = (val) => {
                const question = QUESTIONS[currentQIndex];
                if (!question || isAdvancingRef.current) return;
                isAdvancingRef.current = true;
                setAnswers(previous => ({ ...previous, [question.id]: val }));
                window.CHBBackend?.progress({...answers,[question.id]:val}).catch(error=>console.error('Answer save not confirmed',error));
                setNavigationError('');
                const answeredIndex = currentQIndex;
                answerAdvanceTimerRef.current = setTimeout(() => {
                    if (answeredIndex === 23) setShowTransitionScreen(true);
                    else if (answeredIndex < QUESTIONS.length - 1) setCurrentQIndex(answeredIndex + 1);
                    else setStep('lifestage');
                    isAdvancingRef.current = false;
                    answerAdvanceTimerRef.current = null;
                    document.getElementById('assessment-root').scrollIntoView({block:'start',behavior:'instant'});
                }, 250);
            };

            const handlePrevious = () => {
                clearTimeout(answerAdvanceTimerRef.current);
                answerAdvanceTimerRef.current = null;
                isAdvancingRef.current = false;
                setNavigationError('');
                setShowTransitionScreen(false);
                setCurrentQIndex(index => Math.max(0, index - 1));
                document.getElementById('assessment-root').scrollIntoView({block:'start',behavior:'instant'});
            };

            const processPartnerData = (myScores, pScores) => {
                setPartnerResults({ scores: pScores });
                let diffSum = 0;
                DIMENSIONS.forEach(dim => { diffSum += Math.abs((myScores[dim] || 0) - (pScores[dim] || 0)); });
                const compatibility = Math.max(0, Math.round(100 - (diffSum / DIMENSIONS.length)));
                setCompatibilityScore(compatibility);
            };

            const getInfographicData = (ans, sc, stage) => {
                let issues = [];
                let proposals = [];

                if (sc['儲蓄與未來準備'] < 60 || ans['q10'] <= 1 || ans['q11'] <= 1 || ans['q29'] === 'A' || ans['q29'] === 'C') {
                    issues.push({ id: 1, title: '醫療照護與退休準備', desc: '估算退休及長照費用，建立固定給付與預備金安排', icon: 'fa-notes-medical' });
                }
                if (ans['q27'] === 'C' || ans['q28'] === 'B' || ans['q28'] === 'C' || ans['q24'] === 3 || ans['q29'] === 'B') {
                    issues.push({ id: 2, title: '預防失智與財產安全', desc: '預先討論財產管理、重要支出給付及適當監督安排', icon: 'fa-brain' });
                }
                if (sc['財務合拍與家庭溝通'] < 60 || ans['q19'] <= 1 || ans['q29'] === 'D') {
                    issues.push({ id: 3, title: '家庭照顧與財務共識', desc: '建立照顧責任分工、專款使用與家庭共同決策原則', icon: 'fa-people-roof' });
                }
                if (ans['q29'] === 'D') {
                    issues.push({ id: 4, title: '資產傳承與延續管理', desc: '盤點資產、負債、流動性及受益對象需求', icon: 'fa-file-invoice-dollar' });
                }

                if (issues.length < 4) {
                    const fallbacks = [
                        { id: 5, title: '建立緊急照護預備金', desc: '先盤點未來 3-5 年可能的醫療、照護與生活支出', icon: 'fa-piggy-bank' },
                        { id: 6, title: '盤點照護支持系統', desc: '確認主要照顧者、緊急聯絡人與可用外部照護資源', icon: 'fa-users' },
                        { id: 7, title: '預先安排資產用途', desc: '將生活費、醫療費、照護費分流規劃，避免混用', icon: 'fa-file-signature' },
                        { id: 8, title: '保障及照護資源盤點', desc: '檢視保險、醫療與長照資源，必要時引介專業機構', icon: 'fa-shield-heart' }
                    ];
                    for (let f of fallbacks) {
                        if (issues.length >= 4) break;
                        issues.push(f);
                    }
                }

                if (stage === 'foundation') proposals.push('財富管理信託');
                else if (stage === 'family') proposals.push('婚姻信託');
                else if (stage === 'children') proposals.push('撫育信託');
                else if (stage === 'retirement') {
                    proposals.push('安養信託');
                    if (ans['q27'] === 'C' || ans['q29'] === 'B' || ans['q24'] === 3) proposals.push('安養信託PlUS+');
                }
                else if (stage === 'legacy') proposals.push('傳富信託');

                if (proposals.length === 0) proposals.push('財富管理信託');

                return { issues: issues.slice(0, 4), proposals: proposals.slice(0, 2) };
            };

            const submitAndCalculate = async (selectedLifeStage) => {
                if (submittingRef.current || !selectedLifeStage) return;
                const missingIndex = QUESTIONS.findIndex(question => !Object.prototype.hasOwnProperty.call(answers, question.id));
                if (missingIndex !== -1) {
                    setCurrentQIndex(missingIndex);
                    setShowTransitionScreen(false);
                    setStep('assessment');
                    setNavigationError('請完成這一題後再生成結果。');
                    return;
                }
                submittingRef.current = true;
                setIsSubmitting(true);
                let scores = {};
                let totalScore = 0;

                DIMENSIONS.forEach(dim => {
                    const dimQs = QUESTIONS.filter(q => q.dim === dim && q.type !== 'classification' && q.type !== 'trust_need' && q.type !== 'demographic');
                    if (dimQs.length > 0) {
                        const sum = dimQs.reduce((acc, q) => acc + (answers[q.id] || 0), 0); 
                        const avg = sum / dimQs.length;
                        const normalized = (avg / 3) * 100;
                        scores[dim] = Math.round(normalized);
                        totalScore += normalized;
                    }
                });

                const finalTotal = Math.round(totalScore / DIMENSIONS.length);
                const infoData = getInfographicData(answers, scores, selectedLifeStage);
                
                const myData = { scores, total: finalTotal, lifeStage: selectedLifeStage, infographic: infoData };
                setLifeStage(selectedLifeStage);
                setResults(myData);

                setLoadingMsg('正在為您繪製家庭財務健康圖譜...');
                setStep('loading');

                try {
                    if (!window.CHBBackend) throw new Error('資料服務尚未就緒');
                    await withDeadline(window.CHBBackend.complete(answers,myData));
                    let joined = false;
                    if (inviteCodeFromUrl) {
                        const creator = await withDeadline(window.CHBBackend.joinPair(inviteCodeFromUrl,myData));
                        if(creator?.scores){setAssessmentDocId(inviteCodeFromUrl);setAssessmentRole('joiner');processPartnerData(myData.scores,creator.scores);joined=true;}
                    }
                    if (!joined) await createNewAssessment(myData);
                } catch (error) {
                    console.error('檢測資料送出失敗', error);
                } finally {
                    setStep('result');
                    document.getElementById('assessment-root').scrollIntoView({block:'start',behavior:'instant'});
                    setIsSubmitting(false);
                    submittingRef.current = false;
                }
            };

            const createNewAssessment = async (myData) => {
                const code=await withDeadline(window.CHBBackend.createPair(myData,partner=>processPartnerData(myData.scores,partner.scores)));
                if(code){setMyCode(code);setAssessmentDocId(code);setAssessmentRole('creator');}
            };

            const submitFeedback = async () => {
                if(feedbackSubmittingRef.current||feedbackStatus==='sent'||feedbackAnswers.length===0)return;
                feedbackSubmittingRef.current=true;setFeedbackStatus('sending');
                try {
                    if(!window.CHBBackend||new URLSearchParams(location.search).get('offline')==='1')throw new Error('Feedback service unavailable');
                    await withDeadline(window.CHBBackend.feedback([...feedbackAnswers],RESULT_FEEDBACK.options.filter(option=>feedbackAnswers.includes(option.val)).map(option=>option.label)));
                    setFeedbackStatus('sent');
                } catch(error){console.error('Feedback was not confirmed',error);setFeedbackStatus('idle');}
                finally{feedbackSubmittingRef.current=false;}
            };

            const prepareResultsPdf = async () => {
                if (!results) return null;
                const chartImage = document.querySelector('[data-result-chart] canvas')?.toDataURL('image/png');
                setIsDownloading(true);
                let exportRoot;
                try {
                    if (!window.html2canvas || !window.jspdf?.jsPDF) throw new Error('PDF 元件尚未載入，請稍後再試。');
                    if (document.fonts) await withDeadline(document.fonts.ready);
                    const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
                    const date = new Date().toLocaleDateString('zh-TW', { timeZone: 'Asia/Taipei' });
                    const status = results.total < 50 ? '需要調整，建議優先盤點支出與建立緊急預備金。' : results.total < 75 ? '中度穩健，建議依下方提案強化長照或資產傳承安排。' : '狀態穩健，建議持續維持並留意長期規劃。';
                    const pageStyle = 'width:760px;min-height:1010px;padding:38px;box-sizing:border-box;background:#FCF9F6;color:#514343;font-family:"Noto Sans TC",sans-serif;display:flex;flex-direction:column;';
                    const cardStyle = 'background:white;border:1px solid #EBE3E0;border-radius:18px;padding:22px;margin-top:18px;';
                    const heading = text => '<h2 style="font-size:23px;margin:0 0 16px;font-weight:700">' + escape(text) + '</h2>';
                    const list = values => '<ul style="margin:0;padding-left:24px;font-size:17px;line-height:1.9">' + values.map(value => '<li>' + escape(value) + '</li>').join('') + '</ul>';
                    let overview = '<p style="font-size:14px;color:#938581;margin:0;text-align:center">' + escape(date) + '</p>';
                    overview += '<div style="' + cardStyle + '"><div style="font-size:20px">家庭財務健康分數 <strong style="font-size:36px;color:#D96B70">' + results.total + '</strong> / 100</div><p style="font-size:16px;margin-bottom:0">' + escape(status) + '</p></div>';
                    if (chartImage) overview += '<img src="' + chartImage + '" style="display:block;width:100%;height:230px;object-fit:contain;margin:16px 0" />';
                    if (partnerResults) overview += '<p style="font-size:18px">你們的財務合拍度：' + compatibilityScore + ' 分</p>';
                    overview += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:15px">' + DIMENSIONS.map(dimension => '<div style="padding:9px;background:white;border-radius:8px">' + escape(dimension) + '：<strong>' + results.scores[dimension] + '</strong></div>').join('') + '</div>';
                    overview += '<div style="' + cardStyle + '">' + heading('優先行動建議') + results.infographic.issues.map(issue => '<div style="margin:12px 0"><strong style="font-size:17px">' + escape(issue.title) + '</strong><p style="font-size:15px;line-height:1.6;margin:5px 0">' + escape(issue.desc) + '</p></div>').join('') + '</div>';
                    const pages = [overview];
                    for (const key of results.infographic.proposals) {
                        const proposal = TRUST_PROPOSALS[key];
                        if (!proposal) continue;
                        pages.push('<p style="font-size:15px;color:#938581;margin-top:0">家庭財務健康圖譜｜行動提案</p>' + heading(proposal.title) + '<p style="font-size:16px;color:#C5A059">' + escape(proposal.tag) + '</p><p style="font-size:18px;line-height:1.9">' + escape(proposal.desc) + '</p><div style="' + cardStyle + '">' + heading('服務特色') + list(proposal.features) + '</div><div style="' + cardStyle + '">' + heading('核心整合建議') + list(proposal.coreSuggestions) + '</div><div style="' + cardStyle + '">' + heading('專業資源服務') + list(proposal.proServices) + '</div>');
                    }
                    exportRoot = document.createElement('div');
                    exportRoot.setAttribute('aria-hidden', 'true');
                    exportRoot.style.cssText = 'position:absolute;left:-10000px;top:0;width:760px;pointer-events:none;';
                    const reportHeader = '<div style="margin-bottom:18px"><img src="' + BANK_LOGO + '" alt="彰化銀行" style="display:block;width:180px;height:28px;object-fit:contain" /><h1 style="font-size:30px;margin:25px 0 8px;text-align:center;font-weight:700">家庭財務健康圖譜</h1></div>';
                    const consultationBanner = '<a data-pdf-consultation href="' + CONSULTATION_URL + '" style="display:block;width:360px;max-width:100%;margin:30px auto 0;padding:18px 24px;box-sizing:border-box;border-radius:15px;background:#D96B70;color:white;text-align:center;text-decoration:none;font-size:24px;font-weight:700">預約諮詢拿好禮</a>';
                    exportRoot.innerHTML = pages.map((page, index) => `<div style='${pageStyle}'><div>${reportHeader}${page}</div>${index === pages.length - 1 ? '<div style="margin-top:auto;padding-top:20px">' + consultationBanner + '</div>' : ''}</div>`).join('');
                    document.body.appendChild(exportRoot);
                    for (const img of exportRoot.querySelectorAll('img')) {
                        if (!img.complete || !img.naturalWidth) await withDeadline(img.decode());
                    }
                    const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
                    for (let index = 0; index < exportRoot.children.length; index++) {
                        const page = exportRoot.children[index];
                        const canvas = await window.html2canvas(page, { scale: 1.5, backgroundColor: '#FCF9F6', logging: false, useCORS: true, windowWidth: 1024, ignoreElements: element => element.tagName === 'MAIN' || ['site-header','mobile-dock-slot','site-footer'].some(name => element.classList.contains(name)) });
                        if (index > 0) pdf.addPage();
                        const ratio = Math.min(190 / canvas.width, 273 / canvas.height);
                        const width = canvas.width * ratio;
                        const height = canvas.height * ratio;
                        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (210 - width) / 2, 10, width, height);
                        const banner = page.querySelector('[data-pdf-consultation]');
                        if (banner) {
                            const pageBounds = page.getBoundingClientRect();
                            const bannerBounds = banner.getBoundingClientRect();
                            const scaleX = width / pageBounds.width;
                            const scaleY = height / pageBounds.height;
                            pdf.link((210 - width) / 2 + (bannerBounds.left - pageBounds.left) * scaleX, 10 + (bannerBounds.top - pageBounds.top) * scaleY, bannerBounds.width * scaleX, bannerBounds.height * scaleY, { url: CONSULTATION_URL });
                        }
                        pdf.setFontSize(9);
                        pdf.setTextColor(147, 133, 129);
                        pdf.text((index + 1) + ' / ' + pages.length, 105, 290, { align: 'center' });
                    }
                    const blob = pdf.output('blob');
                    const file = new File([blob], '家庭財務健康檢測結果.pdf', { type: 'application/pdf' });
                    const url = URL.createObjectURL(file);
                    reportObjectUrlsRef.current.push(url);
                    return { file, url };
                } catch (error) {
                    console.error('PDF preparation failed.', error);
                    return null;
                } finally {
                    exportRoot?.remove();
                    setIsDownloading(false);
                }
            };

            // Prepare the file before the user taps the download link. The tap itself
            // never awaits a request or a PDF render, preserving iOS user activation.
            useEffect(() => {
                if (step !== 'result' || !results) return;
                let cancelled = false;
                setPreparedReport(null);
                preparedReportRef.current = null;
                setIsDownloading(true);
                const frame = requestAnimationFrame(() => {
                    const job = reportBuildQueueRef.current.catch(() => null).then(() => cancelled ? null : prepareResultsPdf());
                    reportBuildQueueRef.current = job;
                    job.then(report => {
                        if (cancelled) return;
                        preparedReportRef.current = report;
                        setPreparedReport(report);
                    }).catch(error => console.error('PDF preparation failed.', error));
                });
                return () => { cancelled = true; cancelAnimationFrame(frame); };
            }, [step, results, partnerResults, compatibilityScore]);

            useEffect(() => () => {
                reportObjectUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
            }, []);

            const submitFeedbackAndDownload = event => {
                const report = preparedReportRef.current;
                if (!report || isFeedbackDownloadBusy) {
                    event.preventDefault();
                    return;
                }
                if (feedbackAnswers.length === 0) {
                    event.preventDefault();
                    setFeedbackStatus('needs-selection');
                    document.querySelector('.report-feedback input')?.focus();
                    return;
                }
                // Fire and handle independently; a network failure cannot hold the PDF.
                void submitFeedback();
                const isAppleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
                const sharePolicy = document.permissionsPolicy || document.featurePolicy;
                const shareAllowed = !sharePolicy || typeof sharePolicy.allowsFeature !== 'function' || sharePolicy.allowsFeature('web-share');
                const canSharePdf = isAppleMobile && shareAllowed && typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [report.file] });
                if (canSharePdf) {
                    event.preventDefault();
                    setIsFeedbackDownloadBusy(true);
                    // Call synchronously in the tap event; no await before native sharing.
                    navigator.share({ files: [report.file], title: '家庭財務健康圖譜' })
                        .catch(error => {
                            if (error.name === 'AbortError') return;
                            console.error('Native PDF share was not completed; opening the prepared PDF.', error);
                            window.location.assign(report.url);
                        })
                        .finally(() => setIsFeedbackDownloadBusy(false));
                }
                // Other browsers follow the prepared native download link immediately.
            };

            const handleCompare = async () => {
                const code=partnerCodeInput.trim().toUpperCase();if(code.length!==8||!results)return;setIsCheckingPartner(true);
                try{const creator=await withDeadline(window.CHBBackend.joinPair(code,results));if(creator?.scores){setAssessmentDocId(code);setAssessmentRole('joiner');processPartnerData(results.scores,creator.scores);}}
                catch(error){console.error('Pair comparison not confirmed',error);}
                finally{setIsCheckingPartner(false);}
            };

            const copyText = (text, type) => {
                const textArea = document.createElement("textarea");
                textArea.value = text;
                textArea.style.position = "fixed";
                textArea.style.left = "-999999px";
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    if(type === 'link') {
                        setCopyStatusLink('✓ 已複製'); setTimeout(() => setCopyStatusLink('複製邀請連結'), 2000);
                    }
                } catch (err) {}
                document.body.removeChild(textArea);
            };

            const renderLanding = () => (
                <div className="rpg-intro">
                  <div className="rpg-intro-art"><img src="assets/quest-0.svg" alt="暖金色健檢任務大廳，旅人準備探索財務韌性之盾"/><span className="rpg-art-tag">你的專屬任務，準備開啟</span></div>
                  <div className="rpg-intro-copy"><p className="eyebrow">家庭財務健康檢測</p><h3>解鎖你的<br/>財務健康能力值</h3><p>從生活六大情境自我覺察，得到專屬你的財務健康圖譜與提案。</p><button className="button burgundy" onClick={()=>{ window.CHBBackend?.start().catch(error=>console.error('Assessment start not confirmed',error)); setStep('assessment'); }}>開始我的健檢任務</button><small>約 10–15 分鐘・依真實情況選擇，沒有標準答案</small></div>
                </div>
            );

            const renderAssessment = () => {
                if (showTransitionScreen) {
                    return (
                        <div className="flex flex-col items-center justify-center flex-1 p-6 fade-in">
                            <div className="max-w-2xl w-full bg-white rounded-[2rem] shadow-sm p-10 md:p-16 text-center border border-[#EBE3E0]">
                                <div className="w-20 h-20 rounded-full bg-[#FAF3F0] flex items-center justify-center text-[#D96B70] text-3xl mx-auto mb-6">
                                    <i className="fa-solid fa-map-location-dot"></i>
                                </div>
                                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#514343] mb-4">讓我們更了解你的未來規劃</h2>
                                <p className="text-[#938581] font-medium mb-10 text-sm md:text-base leading-relaxed">
                                    接下來的情境，將幫助我們了解你對退休、照護與財產安全的想法，以提供更精準的行動建議。
                                </p>
                                <button onClick={() => {
                                    setShowTransitionScreen(false);
                                    setCurrentQIndex(24);
                                }} className="px-10 py-4 bg-gradient-to-r from-[#D96B70] to-[#E28565] text-white rounded-full font-bold text-lg hover:shadow-lg transition-all">
                                    繼續填寫
                                </button>
                                <button type="button" onClick={() => { setShowTransitionScreen(false); setCurrentQIndex(23); }} className="block mx-auto mt-5 px-6 py-3 rounded-full border border-[#EBE3E0] text-[#514343] font-bold">上一題</button>
                            </div>
                        </div>
                    );
                }

                const question = QUESTIONS[currentQIndex];
                if(!question) return null;
                const chapter=Math.min(6,Math.floor(currentQIndex/4));
                const guides=['突發狀況出現時，你的資源補給準備好了嗎？','盤點日常的收入與支出，找到生活中的平衡。','現在的一點準備，都是未來的重要補給。','面對市場變化，了解自己的選擇與承受能力。','讓彼此的想法被理解，一起找出共同方向。','辨識風險、安排保護，為重要資源設好防線。','把退休、照護與資源安排，放進你的下一站。'];
                const chapterNames=[...DIMENSIONS,'未來規劃'];
                const scene = window.CHB_SCENARIO_IMAGES?.[question.id] || { desktop: `assets/scenarios/${String(currentQIndex+1).padStart(2,'0')}-desktop.svg`, mobile: `assets/scenarios/${String(currentQIndex+1).padStart(2,'0')}-mobile.svg` };
                return (
                 <div className="rpg-wrapper">
                  <div className="rpg-topbar"><span>健檢旅程 · {chapterNames[chapter]}</span><span>已探索 {currentQIndex} / {QUESTIONS.length} 個情境</span><div className="rpg-map" aria-label={`已完成 ${currentQIndex} 題，共 ${QUESTIONS.length} 題`}>{chapterNames.map((d,i)=><div key={d} className={'rpg-node '+(i<chapter?'complete':i===chapter?'current':'')} title={d}></div>)}</div></div>
                  <div className="rpg-quest">
                   <div className="rpg-scene rpg-scene-replaceable"><picture key={question.id}><source media="(max-width: 767px)" srcSet={scene.mobile || scene.desktop}/><img src={scene.desktop} alt={scene.alt || `${question.dim}：${question.text}的情境插圖。旅程嚮導：${guides[chapter]}`} /></picture></div>
                   <div className="rpg-question"><div className="quest-meta"><span>{question.dim}</span><span>情境 {String(currentQIndex+1).padStart(2,'0')}</span></div><h3 data-question-title tabIndex="-1">{question.text}</h3>
                   <div className="answer-list" role="radiogroup" aria-label={question.text}>{question.options.map((opt,idx)=><button key={question.id+'-'+idx} type="button" className="rpg-answer" role="radio" aria-checked={answers[question.id]===opt.val} onClick={()=>handleAnswer(opt.val)}><span className="answer-letter">{String.fromCharCode(65+idx)}</span><span>{opt.label.replace(/^[A-F]\.\s*/, '')}</span></button>)}</div>
                   <p className="quest-error" role="status">{navigationError}</p><div className="quest-nav"><button type="button" onClick={handlePrevious} disabled={currentQIndex===0}>上一個情境</button><span>選擇後自動前往下一站</span></div>
                   </div>
                  </div>
                  <div className="rpg-awards" aria-label="關卡探索進度">{DIMENSIONS.map((d,i)=><span key={d} className={i<chapter?'earned':''}>{i<chapter?'✓ ':''}{d}</span>)}</div>
                 </div>
                );
            };

            const renderLifeStage = () => (
                <div className="flex flex-col items-center justify-center flex-1 p-6 fade-in">
                    <div className="max-w-4xl w-full bg-white rounded-[2rem] shadow-sm p-10 md:p-12 text-center border border-[#EBE3E0]">
                        <h2 className="font-serif text-3xl font-bold text-[#514343] mb-4">最後一步！</h2>
                        <p className="text-[#938581] font-medium mb-10 text-base">為了提供更準確的圖譜解析，請告訴我們您目前的家庭階段：</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            <button type="button" aria-pressed={lifeStage === 'foundation'} onClick={() => setLifeStage('foundation')} style={lifeStage === 'foundation' ? { backgroundColor: '#FCF5CA', borderColor: '#D4B229', boxShadow: '0 0 0 1px #D4B229' } : {}} className="p-6 border border-[#EBE3E0] rounded-2xl hover:border-[#D96B70] transition group text-center flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-[#FAF3F0] flex items-center justify-center group-hover:bg-white group-hover:text-[#D96B70] text-[#938581] text-lg transition"><i className="fa-solid fa-chart-line"></i></div>
                                <div><h3 className="font-bold text-sm mb-1 text-[#514343]">立業</h3><p className="text-[11px] text-[#938581]">夢想築基</p></div>
                            </button>
                            <button type="button" aria-pressed={lifeStage === 'family'} onClick={() => setLifeStage('family')} style={lifeStage === 'family' ? { backgroundColor: '#FCF5CA', borderColor: '#D4B229', boxShadow: '0 0 0 1px #D4B229' } : {}} className="p-6 border border-[#EBE3E0] rounded-2xl hover:border-[#E28565] transition group text-center flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-[#FAF3F0] flex items-center justify-center group-hover:bg-white group-hover:text-[#E28565] text-[#938581] text-lg transition"><i className="fa-solid fa-house-user"></i></div>
                                <div><h3 className="font-bold text-sm mb-1 text-[#514343]">成家</h3><p className="text-[11px] text-[#938581]">共築未來</p></div>
                            </button>
                            <button type="button" aria-pressed={lifeStage === 'children'} onClick={() => setLifeStage('children')} style={lifeStage === 'children' ? { backgroundColor: '#FCF5CA', borderColor: '#D4B229', boxShadow: '0 0 0 1px #D4B229' } : {}} className="p-6 border border-[#EBE3E0] rounded-2xl hover:border-[#D4B229] transition group text-center flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-[#FAF3F0] flex items-center justify-center group-hover:bg-white group-hover:text-[#D4B229] text-[#938581] text-lg transition"><i className="fa-solid fa-baby-carriage"></i></div>
                                <div><h3 className="font-bold text-sm mb-1 text-[#514343]">育兒</h3><p className="text-[11px] text-[#938581]">子女成長</p></div>
                            </button>
                            <button type="button" aria-pressed={lifeStage === 'retirement'} onClick={() => setLifeStage('retirement')} style={lifeStage === 'retirement' ? { backgroundColor: '#FCF5CA', borderColor: '#D4B229', boxShadow: '0 0 0 1px #D4B229' } : {}} className="p-6 border border-[#EBE3E0] rounded-2xl hover:border-[#D96B70] transition group text-center flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-[#FAF3F0] flex items-center justify-center group-hover:bg-white group-hover:text-[#D96B70] text-[#938581] text-lg transition"><i className="fa-solid fa-person-cane"></i></div>
                                <div><h3 className="font-bold text-sm mb-1 text-[#514343]">相伴</h3><p className="text-[11px] text-[#938581]">熟齡退休</p></div>
                            </button>
                            <button type="button" aria-pressed={lifeStage === 'legacy'} onClick={() => setLifeStage('legacy')} style={lifeStage === 'legacy' ? { backgroundColor: '#FCF5CA', borderColor: '#D4B229', boxShadow: '0 0 0 1px #D4B229' } : {}} className="p-6 border border-[#EBE3E0] rounded-2xl hover:border-[#C5A059] transition group text-center flex flex-col items-center gap-3 md:col-span-1 col-span-2">
                                <div className="w-12 h-12 rounded-full bg-[#FAF3F0] flex items-center justify-center group-hover:bg-white group-hover:text-[#C5A059] text-[#938581] text-lg transition"><i className="fa-solid fa-seedling"></i></div>
                                <div><h3 className="font-bold text-sm mb-1 text-[#514343]">續愛</h3><p className="text-[11px] text-[#938581]">家庭傳承</p></div>
                            </button>
                        </div>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                            <button type="button" onClick={() => { setCurrentQIndex(QUESTIONS.length - 1); setShowTransitionScreen(false); setStep('assessment'); }} disabled={isSubmitting} className="px-8 py-4 rounded-full border border-[#EBE3E0] text-[#514343] font-bold">上一題</button>
                            <button type="button" onClick={() => submitAndCalculate(lifeStage)} disabled={!lifeStage || isSubmitting} className="px-10 py-4 bg-gradient-to-r from-[#D96B70] to-[#E28565] text-white rounded-full font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed">{isSubmitting ? '資料送出中…' : '生成結果'}</button>
                        </div>
                    </div>
                </div>
            );

            const renderLoading = () => (
                <div className="flex flex-col items-center justify-center flex-1 p-6 fade-in">
                    <div className="relative w-16 h-16 mb-8">
                        <div className="absolute inset-0 border-4 border-[#FAF3F0] rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-[#D96B70] rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-[#514343] text-center animate-pulse">{loadingMsg}</h2>
                </div>
            );

            const RadarChart = ({ data, partnerData }) => {
                const chartRef = useRef(null);
                const chartInstanceRef = useRef(null);

                useEffect(() => {
                    if (chartRef.current) {
                        if (chartInstanceRef.current) chartInstanceRef.current.destroy();
                        const ctx = chartRef.current.getContext('2d');
                        
                        const datasets = [{
                            label: '我的圖譜',
                            data: DIMENSIONS.map(dim => data.scores[dim] || 0),
                            backgroundColor: 'rgba(217, 107, 112, 0.15)',
                            borderColor: '#D96B70',
                            pointBackgroundColor: '#fff',
                            pointBorderColor: '#D96B70',
                            pointRadius: 4, borderWidth: 2,
                        }];

                        if (partnerData) {
                            datasets.push({
                                label: '伴侶圖譜',
                                data: DIMENSIONS.map(dim => partnerData.scores[dim] || 0),
                                backgroundColor: 'rgba(212, 178, 41, 0.1)',
                                borderColor: '#D4B229',
                                pointBackgroundColor: '#fff',
                                pointBorderColor: '#D4B229',
                                pointRadius: 4, borderWidth: 2, borderDash: [5, 5]
                            });
                        }

                        chartInstanceRef.current = new Chart(ctx, {
                            type: 'radar',
                            data: { labels: ['財務韌性','收支健康',['儲蓄與','未來準備'],['投資風險','韌性'],['財務合拍與','家庭溝通'],['財務安全與','防詐力']], datasets: datasets },
                            options: {
                                responsive: true, maintainAspectRatio: false, animation: false,
                                scales: {
                                    r: {
                                        min: 0, max: 100, ticks: { stepSize: 20, display: false }, 
                                        grid: { color: 'rgba(235, 227, 224, 0.6)' },
                                        angleLines: { color: 'rgba(235, 227, 224, 0.6)' },
                                        pointLabels: { font: { family: "'Noto Sans TC', sans-serif", size: ctx.canvas.clientWidth < 420 ? 12 : 16, weight: 'bold' }, color: '#514343' }
                                    }
                                },
                                plugins: { legend: { display: !!partnerData, position: 'bottom', labels: { font: { size: 16 } } } }
                            }
                        });
                    }
                    return () => chartInstanceRef.current?.destroy();
                }, [data, partnerData]);
                return <div className="relative w-full h-80 md:h-96"><canvas ref={chartRef}></canvas></div>;
            };

            const renderResult = () => {
                const info = results.infographic;
                let statusText = "狀態穩健，建議持續維持並留意長期規劃。";
                if (results.total < 50) statusText = "需要調整，建議優先盤點支出與建立緊急預備金。";
                else if (results.total < 75) statusText = "中度穩健，建議依下方提案強化長照或資產傳承安排。";

                return (
                    <div className="flex-1 pb-20 fade-in bg-[#FCF9F6] text-[20px]">
                        <div className="pt-16 pb-8 px-6 text-center">
                            <h2 className="font-serif text-[34px] md:text-[44px] font-bold mb-3 tracking-wide text-[#514343]">家庭財務健康圖譜</h2>
                            <p className="text-[#938581] text-[18px] font-medium">看見現況，走向更穩定的未來</p>
                        </div>
                        
                        <div className="max-w-4xl mx-auto px-4 md:px-6 mb-12">

                            {partnerResults && (
                                <div className="bg-white rounded-3xl shadow-sm p-6 border border-[#EBE3E0] flex items-center justify-between mb-6 relative overflow-hidden">
                                    <div className="absolute left-0 top-0 w-2 h-full bg-[#D4B229]"></div>
                                    <div className="flex items-center gap-4 ml-4">
                                        <div className="w-12 h-12 rounded-full bg-[#FCF5CA] flex items-center justify-center text-[#D4B229] text-[24px]"><i className="fa-solid fa-puzzle-piece"></i></div>
                                        <div><h2 className="font-serif text-[24px] font-bold text-[#514343] mb-1">你們的財務合拍度</h2><p className="text-[#938581] text-[16px]">不同觀點，拼出更完整的未來</p></div>
                                    </div>
                                    <div className="flex items-baseline gap-1 bg-[#FDFBF9] px-6 py-3 rounded-2xl">
                                        <span className="text-[40px] font-black text-[#D96B70]">{compatibilityScore}</span><span className="text-[#D96B70] font-bold text-[18px]">分</span>
                                    </div>
                                </div>
                            )}

                            <div data-result-chart className="bg-white rounded-[2rem] shadow-sm p-8 border border-[#EBE3E0] flex flex-col justify-center relative">
                                <RadarChart data={results} partnerData={partnerResults} />
                            </div>
                        </div>

                        <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-6">
                            <div className="text-center mb-8 relative">
                                <div className="absolute top-1/2 left-0 w-full h-px bg-[#EBE3E0] -z-10"></div>
                                <span className="bg-[#FCF9F6] px-6 font-serif text-[28px] font-bold text-[#514343]">家庭財務健檢後續建議</span>
                                <p className="text-[#938581] text-[18px] mt-2">依據檢測結果，提供核心整合行動建議與專業資源服務</p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                                <div className="lg:col-span-4 flex flex-col gap-6">
                                    <div className="bg-[#FFF5F3] rounded-[2rem] p-6 border border-[#F5EBE9] relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-10 text-[#D96B70] text-[64px]"><i className="fa-solid fa-clipboard-check"></i></div>
                                        <h3 className="font-bold text-[#514343] flex items-center gap-2 mb-6"><i className="fa-solid fa-file-lines text-[#D96B70]"></i> 本次健檢摘要</h3>
                                        <div className="flex items-center gap-6 mb-6">
                                            <div className="relative w-20 h-20 flex-shrink-0">
                                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                                    <path className="text-white" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                    <path className="text-[#D96B70]" strokeDasharray={`${results.total}, 100`} strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                </svg>
                                                <div className="absolute inset-0 flex items-center justify-center"><span className="text-[28px] font-black text-[#514343]">{results.total}</span></div>
                                            </div>
                                            <div className="font-bold text-[#514343] text-[18px]">家庭財務健康分數</div>
                                        </div>
                                        <div className="bg-white/60 p-4 rounded-xl text-[18px] text-[#514343] font-medium leading-relaxed flex items-start gap-3">
                                            <i className="fa-solid fa-heart mt-1 text-[#D96B70]"></i>
                                            {statusText}
                                        </div>
                                    </div>

                                    <div className="bg-white rounded-[2rem] p-6 border border-[#EBE3E0] flex-grow">
                                        <h3 className="font-bold text-[#514343] flex items-center gap-2 mb-5"><i className="fa-regular fa-lightbulb text-[#E28565]"></i> 優先行動建議</h3>
                                        <ul className="space-y-4">
                                            {info.issues.map((issue, idx) => (
                                                <li key={idx} className="flex items-start gap-4">
                                                    <div className="w-8 h-8 rounded-full bg-[#FAF3F0] text-[#D96B70] flex-shrink-0 flex items-center justify-center font-bold text-[16px] mt-1">
                                                        0{idx + 1}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-[#514343] text-[18px] mb-1">{issue.title}</h4>
                                                        <p className="text-[#938581] text-[16px] leading-relaxed">{issue.desc}</p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="lg:col-span-8 bg-white rounded-[2rem] p-6 md:p-8 border border-[#EBE3E0]">
                                    <h3 className="font-bold text-[#514343] flex items-center gap-2 mb-6 border-b border-[#EBE3E0] pb-4"><i className="fa-solid fa-hands-holding-child text-[#C5A059]"></i> 行動提案 </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {info.proposals.map(propKey => {
                                            const prop = TRUST_PROPOSALS[propKey];
                                            if(!prop) return null;
                                            return (
                                                <div key={propKey} className="bg-[#FCF9F6] rounded-2xl p-6 border border-[#EBE3E0] flex flex-col h-full shadow-sm">
                                                    <div className="flex items-center gap-4 mb-4">
                                                        <div className={`w-14 h-14 flex-shrink-0 rounded-full flex items-center justify-center text-[28px] ${prop.bg} ${prop.color}`}><i className={`fa-solid ${prop.icon}`}></i></div>
                                                        <div>
                                                            <div className={`text-[14px] font-bold px-2 py-0.5 rounded-full inline-block mb-1 ${prop.bg} ${prop.color}`}>{prop.tag}</div>
                                                            <h4 className="font-serif font-bold text-[#514343] text-[22px]">{prop.title}</h4>
                                                        </div>
                                                    </div>
                                                    <p className="text-[#938581] text-[16px] leading-relaxed mb-5">{prop.desc}</p>
                                                    <div className="grid grid-cols-2 gap-2 mb-6">
                                                        {prop.features.map((f, i) => (
                                                            <div key={i} className="bg-white rounded-lg p-2 text-[15px] font-bold text-[#514343] flex items-center gap-1.5 border border-[#EBE3E0]">
                                                                <i className={`fa-solid fa-check ${prop.color}`}></i> {f}
                                                            </div>
                                                        ))}
                                                    </div>
                                                    
                                                    <div className="space-y-5 flex-grow border-t border-[#EBE3E0] pt-5">
                                                        <div>
                                                            <h5 className="font-bold text-[#514343] text-[17px] flex items-center gap-2 mb-2"><i className="fa-solid fa-building-columns text-[#C5A059]"></i> 核心整合建議</h5>
                                                            <ul className="text-[15px] text-[#938581] space-y-1.5 list-disc pl-4 marker:text-[#C5A059]">
                                                                {prop.coreSuggestions.map((s, i) => <li key={i}>{s}</li>)}
                                                            </ul>
                                                        </div>
                                                        <div>
                                                            <h5 className="font-bold text-[#514343] text-[17px] flex items-center gap-2 mb-2"><i className="fa-solid fa-user-tie text-[#E28565]"></i> 專業資源服務</h5>
                                                            <ul className="text-[15px] text-[#938581] space-y-1.5 list-disc pl-4 marker:text-[#E28565]">
                                                                {prop.proServices.map((s, i) => <li key={i}>{s}</li>)}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <fieldset className="report-feedback bg-white rounded-[2rem] shadow-sm border border-[#EBE3E0] p-6 md:p-8" aria-invalid={feedbackStatus === 'needs-selection'}>
                                <legend className="sr-only">{RESULT_FEEDBACK.text}</legend>
                                <h2 className="font-serif text-[24px] md:text-[28px] font-bold text-[#514343] mb-6">{RESULT_FEEDBACK.text}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {RESULT_FEEDBACK.options.map((option) => (
                                        <label key={option.val} className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-colors ${feedbackAnswers.includes(option.val) ? 'border-[#D96B70] bg-[#FFF5F3]' : 'border-[#EBE3E0] hover:bg-[#FAF3F0]'}`}>
                                            <input type="checkbox" disabled={feedbackStatus === 'sending' || feedbackStatus === 'sent'} checked={feedbackAnswers.includes(option.val)} onChange={(event) => { const checked = event.target.checked; setFeedbackAnswers(previous => checked ? [...previous, option.val] : previous.filter(value => value !== option.val)); setFeedbackStatus('idle'); }} className="w-5 h-5 flex-shrink-0 accent-[#D96B70]" />
                                            <span className="text-[20px] font-medium text-[#514343]">{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                                <div className="mt-6 text-center">
                                    <a href={preparedReport?.url} download="家庭財務健康檢測結果.pdf" target="_blank" rel="noopener noreferrer" onClick={submitFeedbackAndDownload} aria-disabled={!preparedReport || isFeedbackDownloadBusy} data-pdf-ready={preparedReport ? 'true' : 'false'} className="report-download px-10 py-3 rounded-full bg-[#D96B70] text-white font-bold">{isDownloading || isFeedbackDownloadBusy ? '處理中…' : '送出回饋下載結果'}</a>
                                </div>
                            </fieldset>

                            {/* 重新設計的底部：配對區與諮詢區 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                                {/* 左側配對碼區 */}
                                {!partnerResults ? (
                                    <div className="bg-white rounded-[2rem] shadow-sm border border-[#EBE3E0] p-8 text-center flex flex-col">
                                        <h2 className="font-serif text-[28px] font-bold text-[#514343] mb-2">財務合拍度檢測</h2>
                                        <p className="text-[#938581] text-[18px] mb-6">分享配對碼或連結給親友測試你們的財務合拍度。</p>
                                        <div className="pair-code-box border border-dashed border-[#D4B229] rounded-2xl bg-[#FCF5CA] flex flex-col justify-center">
                                            <div className="pair-code-number font-bold text-[#D96B70] font-mono">{myCode || '— — — —'}</div>
                                            <button disabled={!myCode} onClick={() => copyText(window.location.origin + window.location.pathname + "?code=" + myCode + "#checkup", 'link')} className="w-full bg-[#D96B70] text-white rounded-full py-3 text-[18px] font-bold shadow-md hover:bg-[#C27376] disabled:opacity-40 disabled:cursor-not-allowed transition mb-2">
                                                {copyStatusLink}
                                            </button>
                                        </div>
                                        <div className="flex gap-2">
                                            <input type="text" value={partnerCodeInput} onChange={(e) => setPartnerCodeInput(e.target.value.toUpperCase())} maxLength={8} placeholder="輸入親友配對碼" className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-[#EBE3E0] text-center font-bold tracking-widest outline-none focus:border-[#D4B229] focus:ring-1 focus:ring-[#D4B229] transition-all bg-[#FDFBF9]"/>
                                            <button onClick={handleCompare} disabled={isCheckingPartner || partnerCodeInput.length !== 8} className="bg-[#514343] hover:bg-[#3A2F2F] text-white px-6 rounded-xl font-bold disabled:opacity-50 transition-colors">比對</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="bg-white rounded-[2rem] shadow-sm border border-[#EBE3E0] p-8 flex flex-col items-center justify-center text-center">
                                        <div className="w-20 h-20 rounded-full bg-[#FCF5CA] flex items-center justify-center text-[#D4B229] text-[34px] mb-6"><i className="fa-solid fa-handshake-angle"></i></div>
                                        <h2 className="font-serif text-[28px] font-bold text-[#514343] mb-3">配對比對完成</h2>
                                        <p className="text-[#938581] text-[18px]">雙人財務健康圖譜已成功合併於上方！</p>
                                    </div>
                                )}

                                {/* 右側進階預約區 */}
                                <div className="bg-[#FFF9E6] border border-[#F2E5A2] rounded-[2rem] shadow-sm p-8 text-center flex flex-col items-center justify-center">
                                    <img src={BANK_LOGO} alt="彰化銀行" className="h-8 mb-6 object-contain" />
                                    <h3 className="font-serif font-bold text-[#514343] text-[28px] mb-3">進階個人化服務</h3>
                                    <p className="text-[#938581] text-[18px] mb-8">彰化銀行，陪你找到更合適的安排。</p>
                                    <a href={CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="bg-[#D96B70] text-white rounded-full px-10 py-4 text-[18px] font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2 mb-5">
                                        預約諮詢拿好禮 <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                    </a>
                                    <a href="tel:0225362951" className="text-[#938581] text-[16px] font-bold hover:text-[#D96B70] transition-colors"><i className="fa-solid fa-phone"></i> 或撥打 (02) 2536-2951 分機 2215</a>
                                </div>
                            </div>

                        </div>
                    </div>
                );
            };

            return (
                <div className="assessment-content">
                    {step==='landing'&&renderLanding()}
                    {step==='assessment'&&renderAssessment()}
                    {step==='lifestage'&&renderLifeStage()}
                    {step==='loading'&&renderLoading()}
                    {step==='result'&&renderResult()}
                </div>
            );
        };

        const root = ReactDOM.createRoot(document.getElementById('assessment-root'));
        root.render(<App />);
    