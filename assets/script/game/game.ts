import { company } from "../../ui/prefab/company/company";
import player from "../../ui/prefab/company/player";
import timer from "./timer";

export namespace game {
   export const gamePlayer = new player();
   export const gameCompany = new company();
   export const timerMgr = new timer();
}