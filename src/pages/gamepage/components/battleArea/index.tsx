import { 
  BattleCard1, 
  BattleCard2, 
  CardContainer, 
  CardName, 
  EnemyCardImage, 
  SummonedCardImage, 
  BattleResultNotification, 
  BattleResultReason, 
  VSDisplay, 
  BattleEffects 
} from './index.element';
import questionMark from "../../../../assets/images/question-mark.webp";

interface BattleAreaProps {
  battle: any;
  judgement: any;
  summoning: boolean;
}

const BattleArea = ({ battle, judgement, summoning }: any) => {
  return (
    <>
      <CardContainer>
        <BattleCard1 summoning={summoning} isPadding={!!battle?.enemyCard?.imgUrl}>
          <CardName>
            <h3>{battle?.enemyCard?.name}</h3>
          </CardName>
          {judgement?.battleResult !== null && judgement?.battleResult === "true" && (
            <h2 style={{
              display: "flex",
              position: "absolute",
              color: "rgba(255, 0, 0, 0.7)",
              fontSize: "min(15vw, 112px)",
              zIndex: 20,
              inset: 0,
              alignItems: "center",
              justifyContent: "center",
              margin: 0,
              userSelect: "none",
              transform: "translate(0%, 0%)",
            }}>
              X
            </h2>
          )}
          <EnemyCardImage
            src={battle?.enemyCard?.imgUrl || questionMark}
            alt={"enemy-card"}
            isQuestionMark={!battle?.enemyCard?.imgUrl}
            isEnemyCard={true}
            loser={judgement?.battleResult !== null ? (judgement?.battleResult === "false" ? false : true) : false}
          />
        </BattleCard1>

        <VSDisplay />

        <BattleEffects active={judgement?.battleResult === null}>
          {[...Array(12)].map((_, i) => (
            <div key={i} className="sparkle" />
          ))}
        </BattleEffects>

        <BattleCard2 summoning={summoning} isPadding={!!battle?.summonedCard?.imgUrl}>
          <CardName>{battle?.summonedCard?.name || "Summon or choose a creature below"}</CardName>
          {judgement?.battleResult !== null && judgement?.battleResult === "false" && (
            <h2 style={{
              position: "absolute",
              color: "rgba(255, 0, 0, 0.7)",
              fontSize: "min(15vw, 112px)",
              zIndex: 20,
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: 0,
              userSelect: "none",
              transform: "translate(0%, 0%)",
            }}>
              X
            </h2>
          )}
          <SummonedCardImage
            src={battle?.summonedCard?.imgUrl || questionMark}
            alt={"my-card"}
            isQuestionMark={!battle?.summonedCard?.imgUrl}
            loser={judgement?.battleResult !== null ? (judgement?.battleResult === "false" ? true : false) : false}
          />
        </BattleCard2>
      </CardContainer>

      {judgement !== null && judgement.battleResult !== null && (
        <>
          <BattleResultNotification>
            {judgement.battleResult === "false"
              ? `${battle?.summonedCard?.name} died`
              : `${battle?.summonedCard?.name} win`}
          </BattleResultNotification>
          <BattleResultReason>{judgement.reason}</BattleResultReason>
        </>
      )}
    </>
  );
};

export default BattleArea; 