import { ResourceType, Resource, ResourceManager } from "./resources";

export enum RobotType {
    OreCollector = "ore_collector",
    ClayCollector = "clay_collector",
    ObsidianCollector = "obsidian_collector",
    GeodeCollector = "geode_collector",
}

export class Robot {
    type: RobotType;

    constructor(type: RobotType, cost: Resource[]) {
        this.type = type;
    }

    farmResources(resourceManager: ResourceManager): void {
        switch (this.type) {
            case RobotType.OreCollector:
                resourceManager.add(ResourceType.ore, 1);
                break;
            case RobotType.ClayCollector:
                resourceManager.add(ResourceType.clay, 1);
                break;
            case RobotType.ObsidianCollector:
                resourceManager.add(ResourceType.obsidian, 1);
                break;
            case RobotType.GeodeCollector:
                resourceManager.add(ResourceType.geode, 1);
                break;
        }
    }
}

class OreCollector extends Robot {
    constructor(cost: Resource[]) {
        super(RobotType.OreCollector, cost);
    }
}

class ClayCollector extends Robot {
    constructor(cost: Resource[]) {
        super(RobotType.ClayCollector, cost);
    }
}

class ObsidianCollector extends Robot {
    constructor(cost: Resource[]) {
        super(RobotType.ObsidianCollector, cost);
    }
}

class GeodeCollector extends Robot {
    constructor(cost: Resource[]) {
        super(RobotType.GeodeCollector, cost);
    }
}

export class RobotManager {
    robots: Robot[];
    robotFactory: Robot[];

    constructor() {
        this.robots = [new OreCollector([])];
        this.robotFactory = [];
    }

    initRobots(costs: Record<RobotType, Resource[]>): Robot[] {
        return Object.values(RobotType).map(
            (type) => new Robot(type, costs[type]),
        );
    }

    canBuildRobot(robot: Robot, resourceManager: ResourceManager): boolean {
        var canAfford = resourceManager.canAfford(robot.cost);
        if (canAfford) {
            for (const resource of robot.cost) {
                resourceManager.add(resource.type, -resource.amount);
            }
        }
        return canAfford;
    }
}
