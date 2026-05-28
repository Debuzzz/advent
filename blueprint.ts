import type { Resource } from "./resources";
import type { RobotType } from "./robot";

export class Blueprint {
    costs: Record<RobotType, Resource[]>;

    constructor(costs: Record<RobotType, Resource[]>) {
        this.costs = costs;
    }
}

export class BlueprintManager {
    blueprints: Blueprint[];

    constructor() {
        this.blueprints = [];
    }

    addBlueprint(blueprint: Blueprint): void {
        this.blueprints.push(blueprint);
    }
}
