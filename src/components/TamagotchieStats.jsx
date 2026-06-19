import { TamagotchieContext } from "../utils/TamagotchieContext";
import { useContext } from 'react';
import './TamagotchieStats.css';

export function TamagotchieStats() {
    const stateTamagotchie = useContext(TamagotchieContext);
    const satiety = stateTamagotchie[0].satiety;
    const health = stateTamagotchie[0].health;
    const fun = stateTamagotchie[0].fun;
    const money = stateTamagotchie[0].money;

    return <div className="row">
        <div className="stats-container">
            <div className="stats">
                <p>Faim : {stateTamagotchie[0].satiety}</p>
                <div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25"
                    aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-success" style={{ width: satiety+ '%' }}>
                            {satiety}
                        </div>
                </div>
            </div>

            <div className="stats">
                <p>Hygiène : {health}</p>
                <div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25"
                    aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-success" style={{ health: health+ '%' }}>
                            {health}
                        </div>
                </div>
            </div>
            <div className="stats">
                <p>Distraction : {fun}</p>
                <div className="progress" role="progressbar" aria-label="Success example" aria-valuenow="25"
                    aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-success" style={{ width: fun+ '%' }}>
                            {fun}
                        </div>
                </div>
            </div>

            <div className="stats-fixed">
                <p>Argent : {money}</p>
            </div>
        </div>
    </div>
}