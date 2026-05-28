import { Resource, ResourceManager } from "./resources";
import { RobotManager } from "./robot";
import { Blueprint } from "./blueprint";

export class Game {
    resourceManager: ResourceManager;
    robotManager: RobotManager;
    blueprints: Blueprint[];

    constructor(blueprints: Blueprint[]) {
        this.resourceManager = new ResourceManager();
        this.robotManager = new RobotManager();
        this.blueprints = blueprints;
    }
}
