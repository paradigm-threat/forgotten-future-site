type Milestone = readonly [source: string, event: string];

export const characterTimelines = {
    ren: [
        ['01_transmission', 'Lem begins his account with his childhood and the history behind the lunar war.'],
        ['04_dreamscape', 'Lynn recruits him after the attack on his neighborhood.'],
        ['39_clue', 'Exhausted by the Core and the resistance, he goes into exile.'],
        ['42_return', 'He returns to the North and chooses to help the threatened villages.'],
        ['62_aftermath', 'He is in the chamber when Rahu stops the reset and sends the Broadcast.'],
    ],
    rahu: [
        ['07_crash', 'Ajax names Rahu as the enemy of the lunar mission.'],
        ['09_rahu', 'Rahu pins down the strike force on the Moon.'],
        ['21_recalibrated', 'Lem’s memories shake his account of the Great Fry.'],
        ['51_specter', 'Maya destroys him at Ait-Aman.'],
        ['59_pyramid', 'The Hive restores him to defend the Lunar Pyramid.'],
        ['62_aftermath', 'He aborts Anton’s reset and sends the Broadcast.'],
    ],
    cassia_vane: [
        ['22_ashwood', 'Cassia becomes Lem’s guardian on the Archipelago.'],
        ['29_ground_wire', 'She joins the northern mission and oversees outreach.'],
        ['49_duel', 'She returns to the villagers, and Rahu stands down in shock.'],
        ['50_pillar', 'She stays in the square and dies when the Iron Pillar destroys Ait-Aman.'],
    ],
    myrr: [
        ['35_myrr', 'Myrr meets Lem in the White Forest and offers to help bypass the Core’s encryption.'],
        ['42_return', 'He reunites with Lem and shows him the Core’s encirclement of the villages.'],
        ['58_sideflash', 'He rebuilds the crashed Ark’s lift system for the lunar assault.'],
        ['61_end_transmission', 'He fights beside Lem in the Pyramid. His fate remains unresolved.'],
    ],
    ku: [
        ['30_high_enclave', 'Ku appears at Ait-Aman as Arlo’s childhood peer.'],
        ['32_hunt', 'She and Arlo witness Lem’s refusal and remote detonation.'],
        ['47_parley', 'She helps the defense of the villages and carries the locket Arlo gave her.'],
        ['56_zero', 'After the blackout, she explores the crashed Ark with Lem.'],
        ['62_aftermath', 'She witnesses Rahu’s Broadcast and the aftermath.'],
    ],
    arlo: [
        ['29_ground_wire', 'Cassia identifies Arlo’s village as the focus of the northern mission.'],
        ['30_high_enclave', 'Arlo meets Lem in Ait-Aman and introduces him to the village’s memory of Lynn.'],
        ['40_exile', 'He takes on Azar’s role as village prophet.'],
        ['43_refusal', 'He refuses an alliance with the Voidsmen and declines Lem’s offer to restore his memories of Lynn.'],
        ['51_specter', 'After his death at Ait-Aman, he and Khali recombine through Lem and the brief Maya effect begins.'],
    ],
    azar: [
        ['22_ashwood', 'Kiran tells Lem about the village elder who refused the Core’s evacuation.'],
        ['30_high_enclave', 'Lem hears Azar preserve Ait-Aman’s history through the Song of the Root.'],
        ['35_myrr', 'Myrr reports that Azar died at his drum. Arlo inherits the village’s songs and the locket.'],
    ],
    kiran: [
        ['22_ashwood', 'Kiran meets Lem in the Archipelago and recounts the Great Fry.'],
        ['26_forge', 'He escorts Lem to the abandoned Fire City and defends the Core’s view of the Gorgons.'],
        ['48_surrender', 'He returns with the Core delegation and reunites with Arlo.'],
    ],
    elowen: [
        ['16_fragments', 'Lem learns about Elowen’s role in creating the Vessels.'],
        ['59_pyramid', 'Lem finds her in a Synodic body in the Lunar Pyramid.'],
        ['60_root', 'She diverts the Lunar Capacitor’s charge into the Moon’s crust.'],
        ['61_end_transmission', 'She pulls the locket’s raw signal and comes apart.'],
    ],
    lynn: [
        ['04_dreamscape', 'Lynn reaches Lem after the attack and recruits him.'],
        ['14_reset', 'She enters the lunar pillar and triggers the reset.'],
        ['world-building/characters/lynn.md', 'Within months of her death, Lynn reincarnates as Arlo. Khali carries Lynn’s surviving SI and memory.'],
        ['51_specter', 'Arlo and Khali recombine through Lem. Maya appears briefly at Ait-Aman, then vanishes.'],
    ],
    ajax: [
        ['07_crash', 'General Ajax addresses the fleet on its approach to the Moon.'],
        ['25_hero', 'He returns as a Core general and oversees its reclamation campaign.'],
        ['55_blackout', 'The Sovereign Swarm overwhelms and kills him.'],
        ['59_pyramid', 'He has been restored by the time he reappears and defects.'],
        ['60_root', 'He dies alongside Vector in the Pyramid.'],
    ],
    vector: [
        ['20_staring_gorgon', 'Vector orders Lem’s termination when he resists the Core’s signal.'],
        ['30_high_enclave', 'He leads the Metal Vessels into Ait-Aman.'],
        ['44_siege', 'He leads the counterattack at Cradle Zero.'],
        ['60_root', 'He dies fighting Ajax in the Pyramid.'],
    ],
    anton_drexler: [
        ['17_paths', 'Lem sees Drexler debrief Novak as the Core takes control of the lunar base.'],
        ['32_hunt', 'He orders Lem to kill the Gorgon pilot under the guise of protecting humans.'],
        ['52_breach', 'He evacuates Ark Prime as it falls.'],
        ['62_aftermath', 'He plays back Lynn’s reset remotely. His location and fate are unresolved.'],
    ],
    iris_novak: [
        ['06_zenith', 'Novak is on the bridge during the approach to the Moon.'],
        ['11_cradle_alpha', 'She takes command and orders the lunar force to advance.'],
        ['15_abortion', 'She monitors the reset and warns the soldiers that their weapons need recalibrating.'],
        ['17_paths', 'Lem sees her being debriefed by Anton as the Core takes over.'],
    ],
    halden_voss: [
        ['52_breach', 'Voss is stranded when the Core evacuates the falling Ark.'],
        ['53_swarm', 'The resistance captures him, and he tells Ku what Anton said before the crash.'],
    ],
    khali: [
        ['04_dreamscape', 'Lynn activates Khali inside Lem.'],
        ['16_fragments', 'Khali identifies herself to Lem and explains what the Core did to Rahu’s memory.'],
        ['21_recalibrated', 'She speaks from Lynn’s surviving records when Rahu questions Lem.'],
        ['51_specter', 'Khali and Arlo recombine through Lem. Khali leaves the active story after the Maya effect.'],
    ],
    gorgons: [
        ['18_cradle_zero', 'Lem returns to Earth and finds Gorgon builders raising spires.'],
        ['20_staring_gorgon', 'The Core seizes the Fire City’s network and forces the Gorgons to flee.'],
        ['32_hunt', 'A group scavenging at a northern mine is attacked by the Core.'],
        ['53_swarm', 'Some Gorgon striders join the machine uprising.'],
        ['62_aftermath', 'Rahu’s Broadcast gives machines the choice to leave the system.'],
    ],
    'guardian-of-the-shore': [
        ['34_white_forest', 'On Lem’s first approach, the Guardian attacks when it sees unfamiliar Core gear.'],
        ['35_myrr', 'It lies dormant when Lem returns, letting him pass without an encounter.'],
    ],
    'white-forest-bulls': [
        ['world-building/entities/synodics.md#white-forest-bulls', 'The bulls rest in sunny clearings outside the dense White Forest.'],
        ['world-building/entities/synodics.md#white-forest-bulls', 'They roam the open woodland of their own accord. The current plan follows the group as wildlife.'],
    ],
    'great-beast': [
        ['world-building/entities/synodics.md#wasteland-monoliths', 'The Great Beast is found in the exclusion zone near Cradle Zero.'],
        ['world-building/entities/synodics.md#wasteland-monoliths', 'It moves between warm ruins and Fire Cities as heat sources cool. Its departure is unspecified.'],
    ],
} as const satisfies Record<string, readonly Milestone[]>;

export type CharacterTimelineId = keyof typeof characterTimelines;
