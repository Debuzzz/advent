import { Blueprint } from "./blueprint";
import { Game } from "./game";
import { Resource, ResourceType } from "./resources";

function main() {
    const blueprints: Blueprint[] = [];
    const blueprint1: Blueprint = new Blueprint({
        ore_collector: [new Resource(ResourceType.ore, 4)],
        clay_collector: [new Resource(ResourceType.ore, 2)],
        obsidian_collector: [
            new Resource(ResourceType.ore, 3),
            new Resource(ResourceType.clay, 14),
        ],
        geode_collector: [
            new Resource(ResourceType.ore, 2),
            new Resource(ResourceType.obsidian, 7),
        ],
    });
    blueprints.push(blueprint1);

    const game = new Game(blueprints);

    console.log("Game initialized with blueprints:", game.blueprints);
}

main();
