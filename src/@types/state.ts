interface Card {
    id: string,
    owner: string,
    name: string,
    imgUrl?: string,
    isNFT?: boolean,
    level?: number,
    exp?: number,
    energy?: number,
}

interface InitState {
    myCard: Card[],
    currentCardId: string,
    signature: null,
    battle: Battle,

    isBattle: boolean,
    isRecruitAvailable: boolean,
    isRecuritActive: boolean,
    battleResult: string | null,
    reason: string | null,
}

interface User {
    nickName: string,
    address: string,
    gold: number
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
