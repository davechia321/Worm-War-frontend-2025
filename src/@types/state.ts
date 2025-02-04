interface Card {
    id: String,
    owner: String,
    name: String,
    imgUrl?: String,
    isNFT?: boolean,
    level?: number,
    exp?: number,
    energy?: number,
}

interface InitState {
    myCard: Card[],
    currentCardId: String,
    signature: null,
    battle: Battle,

    isBattle: boolean,
    isRecruitAvailable: boolean,
    isRecuritActive: boolean,
    battleResult: string | null,
    reason: string | null,
}

interface User {
    nickName: String,
    address: String,
    gold: Number
}

interface Battle {
    owner: string,
    level: number,
    myCards: Card[],

    enemyCard?: {
        id: string;
        name: string;
        imgUrl: string;
    },
    summonedCard?: {
        name: string;
        imgUrl: string;
    },
}
