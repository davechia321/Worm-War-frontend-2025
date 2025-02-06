import { useGlobalContext } from "../context";

const useLoading = () => {
    const { state, stateRef, update, updateWithFunction }: any = useGlobalContext();

    const PageLoadingTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isPageLoading: true } }));
    }

    const PageLoadingFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isPageLoading: false } }));
    }

    const SummonLoadingTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, summoning: true } }));
    }

    const SummonLoadingFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, summoning: false } }));
    }

    const ActionLoadingTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isActionLoading: true } }));
    }

    const ActionLoadingFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isActionLoading: false } }));
    }

    const RecruitAvailableTrue = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitAvailable: true } }));
    }

    const RecruitAvailableFalse = () => {
        updateWithFunction((prevState: any) => ({ ...prevState, loading: { ...prevState.loading, isRecruitAvailable: false } }));
    }


    return {
        summoning: stateRef.current.loading.summoning,
        isPageLoading: stateRef.current.loading.isPageLoading,
        isActionLoading: stateRef.current.loading.isActionLoading,
        isSummonLoading: stateRef.current.loading.isSummonLoading,
        isRecruitAvailable: stateRef.current.loading.isRecruitAvailable,

        PageLoadingTrue,
        PageLoadingFalse,
        ActionLoadingTrue,
        ActionLoadingFalse,
        SummonLoadingTrue,
        SummonLoadingFalse,
        RecruitAvailableTrue,
        RecruitAvailableFalse,
    }
}

export default useLoading;