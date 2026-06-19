import { TamagotchieContext } from "../utils/TamagotchieContext";
import { useContext } from "react";
import { DATA_ACTIONS } from "../data/actions";

export function TamagotchieActions() {
    const tamagotchie = useContext(TamagotchieContext);

    function handleNewAction(event) {
        const targetAction = event.target.dataset.targetAction;
        
        tamagotchie[1]((prev) => ({
                    ...prev,
                    satiety: prev.satiety + DATA_ACTIONS[targetAction].satiety,
                    health: prev.satiety + DATA_ACTIONS[targetAction].health,
                    fun: prev.satiety + DATA_ACTIONS[targetAction].fun,
                    money: prev.satiety + DATA_ACTIONS[targetAction].money,
                }));
    }

    return <div className="row">
        <button onClick={handleNewAction} data-target-action="eat">
            Manger
        </button>

        <button onClick={handleNewAction} data-target-action="play">
            Jouer
        </button>

        <button onClick={handleNewAction} data-target-action="takeshower">
            Se doucher
        </button>

        <button onClick={handleNewAction} data-target-action="work">
            Travailler
        </button>
    </div>
}