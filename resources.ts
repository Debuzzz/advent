export enum ResourceType {
    ore = "ore",
    clay = "clay",
    obsidian = "obsidian",
    geode = "geode",
}

export class Resource {
    type: ResourceType;
    amount: number;

    constructor(type: ResourceType, amount: number) {
        this.type = type;
        this.amount = amount;
    }
}

export class ResourceManager {
    private resources: Map<ResourceType, number>;

    constructor() {
        this.resources = new Map<ResourceType, number>();
        for (const type in ResourceType) {
            this.resources.set(
                ResourceType[type as keyof typeof ResourceType],
                0,
            );
        }
    }

    add(type: ResourceType, amount: number): void {
        const currentAmount = this.resources.get(type) || 0;
        this.resources.set(type, currentAmount + amount);
    }

    get(type: ResourceType): number {
        return this.resources.get(type) || 0;
    }

    hasEnough(type: ResourceType, amount: number): boolean {
        return (this.resources.get(type) || 0) >= amount;
    }

    canAfford(cost: Resource[]): boolean {
        for (const resource of cost) {
            if (!this.hasEnough(resource.type, resource.amount)) {
                return false;
            }
        }
        return true;
    }
}

