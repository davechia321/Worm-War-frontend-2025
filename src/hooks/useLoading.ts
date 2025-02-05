import { useGlobalContext } from "../context";

const useLoading = () => {
    const { state, stateRef, update, updateWithFunction }: any = useGlobalContext();

    const PageLoadingTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isPageLoading: true } }));
    }

    const PageLoadingFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isPageLoading: false } }));
    }

    const BattleLoadingTrue = () => {
        update({ loading: { ...state.loading, isBattleLoading: true } });
    }

    const BattleLoadingFalse = () => {
        update({ loading: { ...state.loading, isBattleLoading: false } });
    }

    const RecruitLoadingTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitLoading: true } }));
    }

    const RecruitLoadingFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitLoading: false } }));
    }

    const EnemyLoadingTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isEnemyLoading: true } }));
    }

    const EnemyLoadingFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isEnemyLoading: false } }));
    }

    const SummonLoadingTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, summoning: true } }));
    }

    const SummonLoadingFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, summoning: false } }));
    }

    // const RecruitActiveTrue = () => {
    //     updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitActive: true } }));
    // }

    // const RecruitActiveFalse = () => {
    //     updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitActive: false } }));
    // }

    const RecruitAvailableTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitAvailable: true } }));
    }

    const RecruitAvailableFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitAvailable: false } }));
        // update({ loading: { ...state.loading, isRecruitAvailable: false } });
    }

    return {
        isPageLoading: stateRef.current.loading.isPageLoading,
        isRecruitActive: stateRef.current.loading.isRecruitActive,
        isRecruitAvailable: stateRef.current.loading.isRecruitAvailable,
        isBattleLoading: stateRef.current.loading.isBattleLoading,
        isRecruitLoading: stateRef.current.loading.isRecruitLoading,
        isEnemyLoading: stateRef.current.loading.isEnemyLoading,
        isSummonLoading: stateRef.current.loading.isSummonLoading,

        summoning: stateRef.current.loading.summoning,

        // RecruitActiveTrue,
        // RecruitActiveFalse,
        RecruitAvailableTrue,
        RecruitAvailableFalse,
        PageLoadingTrue,
        PageLoadingFalse,
        BattleLoadingTrue,
        BattleLoadingFalse,
        RecruitLoadingTrue,
        RecruitLoadingFalse,
        EnemyLoadingTrue,
        EnemyLoadingFalse,
        SummonLoadingTrue,
        SummonLoadingFalse,
    }
}

export default useLoading;