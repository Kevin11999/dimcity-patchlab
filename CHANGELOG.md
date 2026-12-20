<!-- Generated from core/manual.js by scripts/build-manual.mjs — do not edit by hand, run `npm run manual`. -->

# Changelog

All notable changes to DimCity PatchLab. The entry of a version is also the text of its GitHub release.

## 0.24.2 — 2026-12-20

- Fixed: a device whose IP address was changed by hand is also one entry when it is in another IP range than this computer (for example a laptop without an address): the device is asked which addresses it has now.

<details><summary>Nederlands</summary>

- Opgelost: een apparaat waarvan het IP-adres met de hand is veranderd blijft ook één item als het in een ander IP-bereik staat dan deze computer (bijvoorbeeld een laptop zonder adres): het apparaat wordt gevraagd welke adressen het nu heeft.

</details>

## 0.24.1 — 2026-12-20

- Fixed: a device whose IP address was changed by hand is recognised by its MAC address / serial number and stays one entry, with its link to the plan and your changes.

<details><summary>Nederlands</summary>

- Opgelost: een apparaat waarvan het IP-adres met de hand is veranderd wordt herkend aan zijn MAC-adres / serienummer en blijft één item, met zijn koppeling aan het plan en je wijzigingen.

</details>

## 0.24.0 — 2026-12-20

- New: devices are found the Luminex way by default (an Art-Net poll per ticked adapter, mDNS, LLDP; the IP scan only as a fallback), also in another IP range (read over IPv6), with a choice in Settings > Network (Luminex way / IP range / both), a label per device with how it was found, and a button for the Windows Firewall rule.

<details><summary>Nederlands</summary>

- Nieuw: apparaten worden standaard op de Luminex-manier gevonden (een Art-Net-poll per aangevinkte adapter, mDNS, LLDP; de IP-scan alleen als terugval), ook in een ander IP-bereik (uitgelezen via IPv6), met een keuze bij Instellingen > Netwerk (Luminex-manier / IP-bereik / beide), een label per apparaat met hoe het gevonden is, en een knop voor de Windows Firewall-regel.

</details>

## 0.23.0 — 2026-12-10

- New: QR codes open a page with the overview of a DB, node, switch or the whole show (choose what goes in), a DB can have a name / location shown next to its name, and fixes to the send order, ETH labels and the PDF node card.

<details><summary>Nederlands</summary>

- Nieuw: QR-codes openen een pagina met het overzicht van een DB, node, switch of de hele show (kies wat erin komt), een DB kan een naam / locatie krijgen die naast de naam staat, en fixes voor de verstuurvolgorde, ETH-labels en de PDF-nodekaart.

</details>

## 0.22.3 — 2026-10-16

- Fixed: every device is read back and checked before its IP address changes, and what did not arrive is sent again (a switch that says ok to the trunk call and does nothing now gets its trunk ports port by port).

<details><summary>Nederlands</summary>

- Opgelost: elk apparaat wordt teruggelezen en gecontroleerd voordat zijn IP-adres verandert, en wat niet aankwam wordt opnieuw gestuurd (een switch die ok zegt op de trunkaanroep en niets doet krijgt zijn trunkpoorten nu per poort).

</details>

## 0.22.2 — 2026-10-16

- New: offline devices can be removed from the Network config list (one by one or all), a device that comes back with a new IP address is recognised by its MAC / serial number and keeps its link, and a failed call names the call and what the device said.

<details><summary>Nederlands</summary>

- Nieuw: offline apparaten kunnen uit de lijst van Netwerkconfig gehaald worden (los of allemaal), een apparaat dat met een nieuw IP-adres terugkomt wordt herkend aan zijn MAC / serienummer en houdt zijn koppeling, en een mislukte aanroep noemt de aanroep en wat het apparaat zei.

</details>

## 0.22.1 — 2026-10-15

- Fixed: the Fill step of the Align tool also clears the ETH brush choices of the node cards, so only what the plan wants is sent.

<details><summary>Nederlands</summary>

- Opgelost: de invulstap van de uitlijntool wist ook de ETH-kwastkeuzes van de nodekaarten, zodat alleen gaat wat het plan wil.

</details>

## 0.22.0 — 2026-10-15

- New: devices are found with the Luminex mDNS name (_luminex._tcp.local), with serial number and firmware, and a device in another IP range is reached through its IPv6 link-local address, without adding an address to this computer.

<details><summary>Nederlands</summary>

- Nieuw: apparaten worden gevonden met de Luminex mDNS-naam (_luminex._tcp.local), met serienummer en firmware, en een apparaat in een ander IP-bereik wordt bereikt via zijn IPv6 link-local adres, zonder een adres aan deze computer toe te voegen.

</details>

## 0.21.7 — 2026-10-15

- Fixed: a port painted Trunk ISL no longer adds all 20 groups to a LumiNode; the node only gets the groups it has an address in, and the port goes on its own trunk.

<details><summary>Nederlands</summary>

- Opgelost: een poort die op Trunk ISL staat voegt niet meer alle 20 groepen toe aan een LumiNode; de node krijgt alleen de groepen waar hij een adres in heeft en de poort komt op zijn eigen trunk.

</details>

## 0.21.6 — 2026-10-15

- Fixed: after “Fill from the plan” the ETH tiles of a LumiNode in Network config show the VLAN the plan wants (marked as a change), not only what the node has now.

<details><summary>Nederlands</summary>

- Opgelost: na “Invullen uit het plan” tonen de ETH-tegels van een LumiNode in Netwerkconfig het VLAN dat het plan wil (als wijziging gemarkeerd), niet alleen wat de node nu heeft.

</details>

## 0.21.5 — 2026-10-15

- New: in the planner (Network > Nodes) ETH1 and ETH2 of a LumiNode are tiles you paint with “Trunk ISL” or a VLAN; it is saved in the project and “Fill from the plan” puts it on the node.

<details><summary>Nederlands</summary>

- Nieuw: in de planner (Netwerk > Nodes) zijn ETH1 en ETH2 van een LumiNode tegels die je schildert met “Trunk ISL” of een VLAN; het wordt in het project bewaard en “Invullen uit het plan” zet het op de node.

</details>

## 0.21.4 — 2026-10-15

- New: Apply in Network config can always be clicked; with nothing changed it sends the plan to the device again.

<details><summary>Nederlands</summary>

- Nieuw: Toepassen in Netwerkconfig kan altijd worden aangeklikt; zonder wijzigingen stuurt hij het plan opnieuw naar het apparaat.

</details>

## 0.21.3 — 2026-10-15

- New: in Network config a LumiNode shows ETH1 and ETH2 next to its DMX ports; paint them like a switch with “Trunk ISL” (the node’s own trunk) or a VLAN.

<details><summary>Nederlands</summary>

- Nieuw: in Netwerkconfig toont een LumiNode ETH1 en ETH2 naast zijn DMX-poorten; schilder ze zoals een switch met “Trunk ISL” (de eigen trunk van de node) of een VLAN.

</details>

## 0.21.2 — 2026-10-15

- New: Network config compares the plan with every linked switch and node by itself and shows “differs from the plan: N” on the card and at the top, so a port you changed in the plan is seen as something that has to be sent again.

<details><summary>Nederlands</summary>

- Nieuw: Netwerkconfig vergelijkt het plan zelf met elke gekoppelde switch en node en toont “wijkt af van het plan: N” op de kaart en bovenaan, zodat een poort die je in het plan wijzigde wordt gezien als iets dat nog verstuurd moet worden.

</details>

## 0.21.1 — 2026-10-15

- Fixed: the copper links between two switches are now sent as trunk ports (with the VLANs of the other switch), like the fibre links; before only the port plan showed them as trunk.

<details><summary>Nederlands</summary>

- Opgelost: de kopersverbindingen tussen twee switches worden nu als trunkpoort gestuurd (met de VLAN’s van de andere switch), net als de glasvezelverbindingen; eerst toonde alleen de poortplanning ze als trunk.

</details>

## 0.21.0 — 2026-10-15

- Changed: on a node with two network ports the cable to the switch is ETH2 (a trunk on an advanced node, access VLAN 200 on a basic one); in the Advanced screen every network port is set to trunk (several VLANs) or access (one VLAN), and ETH1 is only used when you give it a VLAN. Nodes that already have their own choice keep it.

<details><summary>Nederlands</summary>

- Aangepast: bij een node met twee netwerkpoorten is de kabel naar de switch ETH2 (een trunk bij een advanced node, access VLAN 200 bij een basis-node); in het Advanced-scherm stel je elke netwerkpoort in als trunk (meerdere VLAN’s) of access (één VLAN), en ETH1 wordt alleen gebruikt als je hem een VLAN geeft. Nodes met een eigen keuze houden die.

</details>

## 0.20.9 — 2026-10-14

- New: a LumiNode can only be linked to a place of the plan with as many DMX ports (a LumiNode 4 never gets the place of a LumiNode 12), in the Align tool and in Network config; a wrong link is reported and nothing is sent to it.

<details><summary>Nederlands</summary>

- Nieuw: een LumiNode kan alleen gekoppeld worden aan een plek uit het plan met evenveel DMX-poorten (een LumiNode 4 krijgt nooit de plek van een LumiNode 12), in de uitlijntool en in Netwerkconfig; een verkeerde koppeling wordt gemeld en er wordt niets naar gestuurd.

</details>

## 0.20.8 — 2026-10-14

- New: on the node card of the Network config you choose per network port (ETH) trunk (several VLANs, up to all 20) or access (one VLAN); an advanced node always gets the addresses of the plan (management and VLANs); only ONE group of a node takes part in the lighting data (input + output).

<details><summary>Nederlands</summary>

- Nieuw: op de nodekaart van Netwerkconfig kies je per netwerkpoort (ETH) trunk (meerdere VLAN's, tot alle 20) of access (één VLAN); een advanced node krijgt altijd de adressen van het plan (management en VLAN's); maar ÉÉN groep van een node doet mee met de lichtdata (input + output).

</details>

## 0.20.7 — 2026-10-14

- Changed: the lighting group of an advanced LumiNode is always input + output and cannot configure the node (also when the node has it already, as long as management can); the network port (ETH) of a node follows the switch port it is plugged in in the port plan.

<details><summary>Nederlands</summary>

- Aangepast: de lichtgroep van een advanced LumiNode is altijd input + output en kan de node niet instellen (ook als de node hem al heeft, zolang management het kan); de netwerkpoort (ETH) van een node volgt de switchpoort waar hij in de poortplanning op zit.

</details>

## 0.20.6 — 2026-10-14

- Fixed: a LumiNode with its own ISL trunk (which it reports as editable) now uses it instead of getting an extra trunk; a new lighting group on a node is made with allow_config off (only management can configure the node).

<details><summary>Nederlands</summary>

- Opgelost: een LumiNode met een eigen ISL-trunk (die hij als aanpasbaar meldt) gebruikt die nu in plaats van een extra trunk te krijgen; een nieuwe lichtgroep op een node wordt aangemaakt met allow_config uit (alleen management kan de node instellen).

</details>

## 0.20.5 — 2026-10-14

- Fixed: an advanced LumiNode now gets its lighting VLAN as input for DMX outputs (output for DMX inputs); a node that cannot split input and output gets input+output instead of refusing the whole network config; the network inputs of the engines are put on the lighting group after the network config, in one send; an engine that is not set up yet is set to forward.

<details><summary>Nederlands</summary>

- Opgelost: een advanced LumiNode krijgt de licht-VLAN nu als input voor DMX-uitgangen (output voor DMX-ingangen); een node die input en output niet kan splitsen krijgt input+output in plaats van de hele netwerkconfig te weigeren; de netwerk-ingangen van de engines komen na de netwerkconfig op de lichtgroep, in één keer sturen; een engine die nog niet is ingesteld wordt op doorsturen gezet.

</details>

## 0.20.4 — 2026-10-14

- Fixed: “Send config” now really sends the VLAN names and colours of the VLAN overview to the groups a GigaCore already has (before, only new groups got their name).

<details><summary>Nederlands</summary>

- Opgelost: “Config sturen” stuurt de VLAN-namen en -kleuren uit het VLAN-overzicht nu echt naar de groepen die een GigaCore al heeft (eerst kregen alleen nieuwe groepen hun naam).

</details>

## 0.20.3 — 2026-10-13

- New: the config sends the name and colour of every VLAN of the VLAN overview (groups 2–20, VLAN 1 stays) to the groups a GigaCore or LumiNode already has, and on an advanced LumiNode the network inputs and outputs of the engines are put on the lighting group (VLAN 200).

<details><summary>Nederlands</summary>

- Nieuw: de config stuurt de naam en kleur van elke VLAN uit het VLAN-overzicht (groep 2–20, VLAN 1 blijft) naar de groepen die een GigaCore of LumiNode al heeft, en bij een advanced LumiNode staan de netwerkingangen en -uitgangen van de engines op de lichtgroep (VLAN 200).

</details>

## 0.20.2 — 2026-10-13

- Fixed: a device or address without its own mask gets 255.255.0.0 (not 255.255.255.0); the group names and colours of the plan are always sent to the switches and nodes (a built-in GigaCore group the switch refuses is reported); the Align tool stops every blinking switch when you link, skip, go on or close it (a LumiNode has no stop in its API).

<details><summary>Nederlands</summary>

- Opgelost: een apparaat of adres zonder eigen mask krijgt 255.255.0.0 (niet 255.255.255.0); de groepsnamen en kleuren uit het plan gaan altijd mee naar de switches en nodes (een ingebouwde GigaCore-groep die de switch weigert wordt gemeld); de Uitlijntool stopt elke knipperende switch bij koppelen, overslaan, doorgaan en sluiten (een LumiNode heeft geen stop in zijn API).

</details>

## 0.20.1 — 2026-10-13

- Fixed: the Windows build of 0.19.2 and 0.20.0 failed because the syntax check could not find its files on Windows. Nothing else changed.

<details><summary>Nederlands</summary>

- Opgelost: de Windows-build van 0.19.2 en 0.20.0 mislukte doordat de syntaxcontrole op Windows zijn bestanden niet vond. Verder is niets veranderd.

</details>

## 0.20.0 — 2026-10-13

- New: Publish makes one DB booklet per DimCity (start sheet, what is in it, how to build it, LK overview, node addresses, switch IP scheme; every sheet can be switched off) and four books for the whole show with a cover: IP & VLAN, nodes & switches, LK & splitters, signal flow. Three folders: DB booklets, Network info, Stickers. A switch shows one address.

<details><summary>Nederlands</summary>

- Nieuw: Publiceren maakt per DimCity één DB-boekje (startblad, wat erin zit, hoe het gebouwd wordt, LK-overzicht, node-adressen, IP-schema van de switches; elk blad kan uit) en vier boeken voor de hele show met voorblad: IP & VLAN, nodes & switches, LK & splitters, signal flow. Drie mappen: DB-boekjes, Netwerkinfo, Stickers. Een switch toont één adres.

</details>

## 0.19.2 — 2026-10-13

- Fixed: Luminex nodes (a switched-off input is found again, a change that cannot finish is no longer half sent, universes outside the allowed range are refused, group names cut on bytes). New: “Apply all without IP” and a confirmation before IP addresses are sent. Removed: confetti, the rainbow show and rainbow flow, and unused code.

<details><summary>Nederlands</summary>

- Opgelost: Luminex-nodes (een uitgeschakelde ingang wordt weer gevonden, een wijziging die niet kan slagen wordt niet meer half gestuurd, universes buiten het toegestane bereik worden geweigerd, groepsnamen afgekapt op bytes). Nieuw: “Alles toepassen zonder IP” en een bevestiging voordat IP-adressen worden gestuurd. Weg: confetti, de regenboogshow en regenboogstroom, en ongebruikte code.

</details>

## 0.19.1 — 2026-10-12

- New: “One booklet per DimCity” in Publish gives every DB its own PDF with a start sheet (the DB and its figures) and ticks under the booklet for what goes in it. Fixed: on the 12-port node stickers the bottom row of ports is no longer cut off.

<details><summary>Nederlands</summary>

- Nieuw: “Eén boekje per DimCity” bij Publiceren geeft elke DB zijn eigen PDF met een startblad (de DB en zijn cijfers) en vinkjes onder het boekje voor wat erin komt. Opgelost: op de nodestickers van 12 poorten wordt de onderste rij poorten niet meer afgesneden.

</details>

## 0.19.0 — 2026-10-12

- Fixed: a switch or node trunk always uses the predefined trunk (never a trunk of its own), ETH2 of a node can carry any Luminex VLAN or the trunk, and DMX outputs of a node with the same universe share one engine. New: Publish has groups (Network, LK, Stickers, Handbook) with a free choice of DimCities, and the stickers can run on across DimCities.

<details><summary>Nederlands</summary>

- Opgelost: de trunk van een switch of node gebruikt altijd de predefined trunk (nooit een eigen trunk), ETH2 van een node kan elk Luminex-VLAN of de trunk dragen, en DMX-uitgangen van een node met hetzelfde universe delen één engine. Nieuw: Publiceren heeft groepen (Netwerk, LK, Stickers, Handboek) met vrije keuze van DimCities, en de stickers kunnen doorlopend over de DimCities.

</details>

## 0.18.0 — 2026-10-12

- New: stickers on the HERMA 97 × 42,33 mm sheet (4623 / 4669 / 5056 / 4228 / 8628): every node and switch gets a sticker with its ports (universe, LK / Veam port, VLAN colours) and its address, made on this sheet by default in the set; “New sheet…” asks for a name and saves your own sheet in the show and in the library.

<details><summary>Nederlands</summary>

- Nieuw: stickers op het HERMA-vel 97 × 42,33 mm (4623 / 4669 / 5056 / 4228 / 8628): elke node en switch krijgt een sticker met zijn poorten (universe, LK- / Veam-poort, VLAN-kleuren) en zijn adres, in de set standaard op dit vel; “Nieuw vel…” vraagt om een naam en slaat je eigen vel op in de show en in de bibliotheek.

</details>

## 0.17.1 — 2026-10-12

- Fixed: ports no longer fill when you only move the mouse over them; a click on a node port opens its own settings (universe, name, input/output/off, sACN/Art-Net) that stay put; a port an LK uses warns when you change its universe, and you are told when an LK takes over a port you had set yourself.

<details><summary>Nederlands</summary>

- Opgelost: poorten worden niet meer gevuld door er alleen overheen te bewegen; een klik op een nodepoort opent zijn eigen instellingen (universe, naam, ingang/uitgang/uit, sACN/Art-Net) die blijven staan; een poort die de LK gebruikt waarschuwt als je het universe wijzigt, en je krijgt een melding als een LK een poort overneemt die je zelf had ingesteld.

</details>

## 0.17.0 — 2026-10-12

- Fixed: CSV node lines (Node601,1) sit only on the node you link them to (no longer also on a rack node), loose nodes can be marked “In the DB” or “Elsewhere”, saving a project no longer loses the LK ↔ Veam link rows (LK201 …) or the places of node lines, the Patch List shows the link rows and the import wizard no longer greys out C and CL lines.

<details><summary>Nederlands</summary>

- Opgelost: CSV-nodelijnen (Node601,1) staan alleen op de node die je koppelt (niet meer ook op een rek-node), losse nodes kun je markeren als “In de DB” of “Elders”, opslaan verliest de LK ↔ Veam-koppelregels (LK201 …) en de plek van nodelijnen niet meer, de Patch List toont de koppelregels en de importwizard grijst C- en CL-regels niet meer uit.

</details>

## 0.16.0 — 2026-10-12

- New **Network** tab in Settings: tick the network adapters PatchLab looks at (faster), and an **Automatic** switch that shows LumiNodes and GigaCores by themselves, whatever their IP address (also in another IP range, with a button to reach them) and how each was found; Network config and the Align tool only show where they search.

<details><summary>Nederlands</summary>

- Nieuw tabblad **Netwerk** bij Instellingen: vink de netwerkadapters aan waar PatchLab naar kijkt (sneller), en een schakelaar **Automatisch** die LumiNodes en GigaCores vanzelf toont, welk IP-adres ze ook hebben (ook in een ander IP-bereik, met een knop om erbij te komen) en hoe elk gevonden is; Netwerkconfig en de Uitlijntool tonen alleen nog waar ze zoeken.

</details>

## 0.15.0 — 2026-10-12

- New **Publish** window: all the paperwork in one go into a folder (total DB book, LK info and Node info per DB, stickers for nodes and switches, IP address book, network flow on A3) with the real pages in the preview, both logos and page numbers on every page; also the Fibres grid and snap in the Signal Flow, port names with a short name per device type, network devices in the Device Builder, DB + FOH and more in Setup.

<details><summary>Nederlands</summary>

- Nieuw venster **Publiceren**: al het papierwerk in één keer in een map (totaal DB-boek, LK-info en Node-info per DB, stickers voor nodes en switches, IP-adresboek, netwerkflow op A3) met de echte pagina’s in het voorbeeld, beide logo’s en bladnummers op elke pagina; ook het raster en snappen bij Fibers in de Signaalstroom, poortnamen met een korte naam per devicetype, netwerkapparaten in de Device Builder, DB + FOH en meer in Setup.

</details>

## 0.14.1 — 2026-10-11

- CSV dashes and Cat lines (C701, CL503.4), LK37 / Veam4 sockets worked out smarter, switch defaults (management, SFP trunk), one advanced-network switch with one address per node, DMX defaults, IP range per VLAN; FENT settings are saved in the project now.

<details><summary>Nederlands</summary>

- CSV-streepjes en Cat-lijnen (C701, CL503.4), LK37-/Veam4-aansluitingen slimmer uitgerekend, switchstandaarden (management, SFP trunk), één advanced-netwerkschakelaar met één adres per node, DMX-standaarden, IP-bereik per VLAN; FENT-instellingen worden nu in het project bewaard.

</details>

## 0.14.0 — 2026-10-10

- The **advice is gone**. PatchLab no longer proposes racks, panels or block modes: the card “Advice, best setup”, **Apply advice** and the block-mode advice in Setup are removed — you place racks and devices yourself. What stays is a count: the card **What this DimCity needs** (and the same list in the Rack Builder, for the DimCity you choose) shows what you need — LK37 sockets, Veam4 sockets, node ports — against what the racks give and what is still missing, says **Complete** or **Not complete**, and only where the racks have no socket left it offers loose spiders (as few as possible, as much as possible on the rack).
- CSV **link rows**: `LK101,V101,V102,V103` puts the Veams of A, B and C on that LK by itself (an empty column = none). Setup has a new **step 2, Check the LK ↔ Veam links**, before the racks and devices per DB. An LK and its linked Veams are counted and placed as one unit (the LK37 socket with the Veam4 sockets next to it).
- The socket of every LK and Veam can **always be chosen by hand**, any free LK37 or Veam4 socket, without having to switch anything on. Loose Veams can be coupled to sockets again.
- PDF: the LK / Veam patch is an **LK sheet** now: per LK the 12 ports left to right, each with its universe and the node · node port, and under it the three Veam4 blocks of four ports in the same width.
- Patch board: a **trunk link can be picked up** and dropped on another port of the same switch. **Link to switch…** sets **two lines at once** (main and backup); Link automatically makes two lines where two ports are free on both switches. The dialog warns that two lines between two switches are a loop unless LAG or RSTP is set on the switches.
- The **nodes follow the racks**: the nodes and splitters of the racks of a DimCity now appear on the Nodes tab, the patch board and the overview by themselves (before, they only showed in the Signal Flow). A node whose device was taken out of its rack stays as **no longer in a rack**, with its ID, address, switch port and universes: **Replace** it by another node or **Remove** it. IDs are no longer renumbered. “Nodes from the racks” and “Use as network plan” are gone.
- **Consoles**: a lighting desk (or any other network device) is added on the Nodes tab with a name and one or two network ports, plugged into a switch and given an address from the FENT scheme; it shows on the patch board, the Addresses tab, in the Signal Flow and in the PDF.
- LumiNode **advanced network, rebuilt**: an editor per node with its groups — the VLAN of a group is **always the Luminex one** (also when the show numbers the FENT way), the address of every group comes from the **FENT scheme and can be changed**, plus the lighting data per group. **Both RJ45 ports are set**: two or more groups on a port make it a trunk (the switch port follows), the other port can have a VLAN of its own. Sending (Align tool, Network config) sets groups, addresses and ports and the trunk ports on the switch, announces a node that moves to another address, and only counts a node as checked when planning it again gives nothing more to send.
- Network config: the management VLAN of a switch now follows the VLAN numbering of the show (Luminex: VLAN 1, FENT: 1090); before it was always the FENT number. The switch ports of cables that carry two VLANs are set as trunk members.
- Videos: not re-recorded. The video about the advice is no longer in the list; the video “Racks and devices” still shows the old advice card.

<details><summary>Nederlands</summary>

- Het **advies is weg**. PatchLab stelt geen racks, panelen of bloktypes meer voor: de kaart “Advies, beste setup”, **Advies toepassen** en het bloktype-advies in Setup zijn verwijderd — je plaatst zelf racks en apparaten. Wat blijft is een telling: de kaart **Wat deze DimCity nodig heeft** (en dezelfde lijst in de Rack Builder, voor de DimCity die je kiest) toont wat je nodig hebt — LK37-aansluitingen, Veam4-aansluitingen, nodepoorten — tegenover wat de racks geven en wat er nog mist, zegt **Compleet** of **Niet compleet**, en biedt alleen waar de racks geen aansluiting meer hebben losse spinnen aan (zo min mogelijk, zo veel mogelijk op het rek).
- CSV-**koppelregels**: `LK101,V101,V102,V103` zet de Veams van A, B en C vanzelf op die LK (een lege kolom = geen). Setup heeft een nieuwe **stap 2, LK ↔ Veam-koppelingen controleren**, vóór de racks en apparaten per DB. Een LK en zijn gekoppelde Veams worden als één geheel geteld en geplaatst (de LK37-aansluiting met de Veam4-aansluitingen ernaast).
- De aansluiting van elke LK en Veam kun je **altijd zelf kiezen**, elke vrije LK37- of Veam4-aansluiting, zonder dat je iets hoeft aan te zetten. Losse Veams kun je weer aan aansluitingen koppelen.
- PDF: de LK- / Veam-patch is nu een **LK-blad**: per LK de 12 poorten van links naar rechts, elk met zijn universe en de node · nodepoort, en eronder de drie Veam4-blokken van vier poorten in dezelfde breedte.
- Patchbord: een **trunklink kun je oppakken** en loslaten op een andere poort van dezelfde switch. **Koppel aan switch…** zet **twee lijnen tegelijk** (main en backup); Automatisch koppelen maakt twee lijnen waar op beide switches twee poorten vrij zijn. Het venster waarschuwt dat twee lijnen tussen twee switches een lus zijn tenzij LAG of RSTP op de switches staat.
- De **nodes volgen de racks**: de nodes en splitters van de racks van een DimCity verschijnen nu vanzelf op het tabblad Nodes, het patchbord en het overzicht (eerder stonden ze alleen in de Signaalstroom). Een node waarvan het apparaat uit zijn rek is gehaald blijft staan als **niet meer in een rek**, met zijn ID, adres, switchpoort en universes: **Vervang** hem door een andere node of **Verwijder** hem. ID’s worden niet meer hernummerd. “Nodes uit de racks” en “Gebruik als netwerkplan” zijn weg.
- **Lichttafels**: een lichttafel (of een ander netwerkapparaat) voeg je toe op het tabblad Nodes met een naam en één of twee netwerkpoorten, je steekt hem in een switch en hij krijgt een adres uit het FENT-schema; hij staat op het patchbord, op het tabblad Adressen, in de Signaalstroom en in de PDF.
- LumiNode **advanced netwerk, opnieuw gebouwd**: een editor per node met zijn groepen — het VLAN van een groep is **altijd dat van Luminex** (ook als de show op de FENT-manier nummert), het adres van elke groep komt uit het **FENT-schema en is aan te passen**, plus de lichtdata per groep. **Beide RJ45-poorten zijn in te stellen**: twee of meer groepen op een poort maken er een trunk van (de switchpoort volgt), de andere poort kan een eigen VLAN krijgen. Sturen (Uitlijntool, Netwerkconfig) zet groepen, adressen en poorten en de trunkpoorten op de switch, kondigt een node aan die naar een ander adres gaat, en telt een node pas als gecontroleerd als opnieuw plannen niets meer te sturen oplevert.
- Netwerkconfig: het beheer-VLAN van een switch volgt nu de VLAN-nummering van de show (Luminex: VLAN 1, FENT: 1090); eerder was het altijd het FENT-nummer. De switchpoorten van kabels die twee VLAN’s dragen worden als trunklid gezet.
- Video’s: niet opnieuw opgenomen. De video over het advies staat niet meer in de lijst; de video “Racks en apparaten” toont nog de oude adviezenkaart.

</details>

## 0.13.0 — 2026-10-10

- Network page, rebuilt: the first tab is a **patch board**. Every switch is drawn like its front; drag a node or a cable onto a port (or click the device, then the port). Every device shows what it is (icon, id and type: LumiNode 12, Cat loom …). A device dropped on a used port takes its place, the other one goes back to the tray and the port it came from stays empty. Nothing is placed by itself any more: **Auto-fill ports…** fills the free ports once. A show from an older version keeps its ports as they were. The list of connections with the drop-downs stays below the board.
- Two switches in one DB can be **linked through RJ45 ports as a trunk** (Link to switch…, or Link automatically); linked ports carry every VLAN and take no device.
- New tabs: **Nodes** (per node the universes with the name of the LK or Veam on them, the location, and a list to choose the switch port it is plugged into; the old page “Nodes & Splitters” is part of it now), **Switches** (every switch, also those in racks: address, VLAN / trunk / name / PoE / speed per port, copy to other switches, network cables) and **Addresses**.
- Addresses: every address of every node, splitter and switch in one table, editable, with the **IP plan**: switch 1 of every DB is .1, switch 2 is .2 … and nodes and splitters count on from .11. You see old → new before anything changes. Checks for **duplicate addresses** (also between DimCities and between the extra addresses of one device), addresses outside the scheme, devices of one VLAN in different networks, and a port that is not a trunk although the device on it carries two VLANs.
- LumiNode **advanced network**: tick it on a node and every VLAN becomes a group on the node with its own address and a lighting setting, ports go to a group or a trunk. Network config reads the node’s network configuration, shows what the plan wants and sends it (check, send, activate). The simulator answers the new calls.
- Racks: the Veam4 sockets of an LK37 socket belong to that LK (2× LK37 + 6× Veam4: Veam 1–3 on LK1, 4–6 on LK2; set in the Panel Builder). A separate Veam is no longer patched on them, unless you switch on *A Veam may go on a free Veam4 socket of an LK panel* in Settings → This show (off by default). The network (etherCON) ports of a rack panel now connect to the nodes in the rack.
- **Every LK and every Veam has a colour of its own** — never two the same, also not an LK and a Veam — on the rack, in the Signal Flow, in the PDF and on the labels. Nodes are told apart by their label.
- Settings → **This show**: the prefixes of LK, Veam, network cables and nodes, extra network cable types (own prefix and number of lines), and the rule above. CSV rows like **Node601,1** (node 01 of DB06, port 1) are read and put on that node. LK7-1 is called **LK37** everywhere. A DB can be **deleted**.
- Signal Flow: a block you press lifts at once (shadow, outline) and the cables follow while you move it; a dashed outline shows where it will land. A **grid** with **Snap**, both switchable (size 10 / 20 / 40, hold Alt to move freely). **Fibres run around** the blocks and the texts with right angles, in the Signal Flow and in the fibre overview.
- Device Builder: the preview shows half-width devices as half width (all kinds of devices). The dialogs to copy a switch or a node to others have their left column neatly aligned. The PDF section Switches has a plug list.

<details><summary>Nederlands</summary>

- Pagina Netwerk, opnieuw opgebouwd: het eerste tabblad is een **patchbord**. Elke switch is getekend zoals zijn voorkant; sleep een node of kabel op een poort (of klik het apparaat en dan de poort). Elk apparaat toont wat het is (icoon, id en type: LumiNode 12, Cat loom …). Een apparaat op een bezette poort neemt zijn plek in, het andere gaat terug in de bak en de poort waar het vandaan kwam blijft leeg. Er wordt niets meer vanzelf geplaatst: **Poorten automatisch vullen…** vult de vrije poorten één keer. Een show uit een oudere versie houdt zijn poorten zoals ze waren. De lijst met aansluitingen met de uitklappers blijft onder het bord.
- Twee switches in één DB kun je **via RJ45-poorten als trunk koppelen** (Koppel aan switch…, of Automatisch koppelen); gekoppelde poorten dragen elk VLAN en nemen geen apparaat.
- Nieuwe tabbladen: **Nodes** (per node de universes met de naam van de LK of Veam erop, de locatie, en een lijst om de switchpoort te kiezen waar hij aan zit; de oude pagina “Nodes & splitters” is er onderdeel van), **Switches** (elke switch, ook die in racks: adres, VLAN / trunk / naam / PoE / snelheid per poort, kopiëren naar andere switches, netwerkkabels) en **Adressen**.
- Adressen: elk adres van elke node, splitter en switch in één tabel, te bewerken, met het **IP-plan**: switch 1 van elke DB is .1, switch 2 is .2 … en nodes en splitters tellen door vanaf .11. Je ziet oud → nieuw voor er iets verandert. Controles op **dubbele adressen** (ook tussen DimCities en tussen de extra adressen van één apparaat), adressen buiten het schema, apparaten van één VLAN in verschillende netwerken, en een poort die geen trunk is terwijl het apparaat erop twee VLAN’s draagt.
- LumiNode **advanced netwerk**: vink het aan bij een node en elk VLAN wordt een groep op de node met een eigen adres en een lichtinstelling, poorten gaan naar een groep of een trunk. Netwerkconfig leest de netwerkconfiguratie van de node, toont wat het plan wil en stuurt het (controleren, sturen, activeren). De simulator beantwoordt de nieuwe aanroepen.
- Racks: de Veam4-aansluitingen van een LK37-aansluiting horen bij die LK (2× LK37 + 6× Veam4: Veam 1–3 op LK1, 4–6 op LK2; in te stellen in de Paneelbouwer). Een losse Veam wordt er niet meer op gepatcht, tenzij je *Een Veam mag op een vrije Veam4-aansluiting van een LK-paneel* aanzet in Instellingen → Deze show (standaard uit). De netwerkpoorten (etherCON) van een rekpaneel sluiten nu aan op de nodes in het rek.
- **Elke LK en elke Veam heeft een eigen kleur** — nooit twee dezelfde, ook niet een LK en een Veam — op het rek, in de Signaalstroom, in de PDF en op de labels. Nodes herken je aan hun label.
- Instellingen → **Deze show**: de prefixen van LK, Veam, netwerkkabels en nodes, extra netwerkkabeltypes (eigen prefix en aantal lijnen), en de regel hierboven. CSV-regels als **Node601,1** (node 01 van DB06, poort 1) worden gelezen en op die node gezet. LK7-1 heet overal **LK37**. Een DB kun je **verwijderen**.
- Signaalstroom: een blok dat je indrukt komt meteen omhoog (schaduw, rand) en de kabels volgen terwijl je hem verplaatst; een gestippelde rand toont waar hij terechtkomt. Een **raster** met **Snap**, allebei uit te zetten (grootte 10 / 20 / 40, houd Alt ingedrukt om vrij te verplaatsen). **Fibers lopen om** de blokken en de teksten heen met rechte hoeken, in de Signaalstroom en in het fiberoverzicht.
- Device Builder: de voorvertoning toont halve devices als halve breedte (alle soorten devices). De dialogen om een switch of node naar andere te kopiëren hebben hun linkerkolom netjes uitgelijnd. Het PDF-onderdeel Switches heeft een aansluitlijst.

</details>

## 0.12.0 — 2026-10-07

- One port plan: the ports you set on the Network page (VLAN, trunk, name, PoE, speed) now show everywhere, in the strips under “Network switches”, the connections table, the labels, the PDF and Network config. Before, the strips and the table only showed the automatic plan.
- Patching: choose what goes on the switch ports first (all nodes then the cables, or the other way round) and the order (by id or as planned). Drag a device from one port to another (they swap), drop it in the tray to take it off its port, or use the switch and port in the new table “Connections”. “Unlink all ports” takes everything off so you place it yourself, “Auto-assign again” fills the ports in order. What you place by hand stays.
- Network cables (C): VLAN, location and the universes a line carries (like “1-4, 7”) can be changed per line, and cables and lines can be added or removed. This is kept apart from the CSV, so a new import does not lose it; the CSV export has the VLAN and location you chose.
- New PDF section “Switches: ports and VLAN”: an overview of all switches and fibres, and per switch a drawing of the ports in the VLAN colours with a table of port, device or cable, name, VLAN, mode, PoE, speed, universes and address. Hand-typed port names can be left out.

<details><summary>Nederlands</summary>

- Eén poortplan: de poorten die je op de pagina Netwerk instelt (VLAN, trunk, naam, PoE, snelheid) zie je nu overal, in de poortstroken onder “Netwerkswitches”, de tabel met aansluitingen, de labels, de PDF en Netwerkconfig. Voorheen toonden de stroken en de tabel alleen het automatische plan.
- Aansluiten: kies wat het eerst op de switchpoorten komt (alle nodes en dan de kabels, of andersom) en de volgorde (op id of zoals gepland). Sleep een apparaat van de ene poort naar de andere (ze wisselen), laat het los in de bak om het van zijn poort te halen, of kies de switch en poort in de nieuwe tabel “Aansluitingen”. “Ontkoppel alle poorten” haalt alles eraf zodat je het zelf plaatst, “Opnieuw automatisch indelen” vult de poorten op volgorde. Wat je met de hand plaatst blijft staan.
- Netwerkkabels (C): VLAN, locatie en de universes die een lijn draagt (zoals “1-4, 7”) zijn per lijn te wijzigen en je kunt kabels en lijnen toevoegen of verwijderen. Dit wordt los van de CSV bewaard, dus een nieuwe import verliest het niet; de CSV-export bevat het VLAN en de locatie die je koos.
- Nieuw PDF-onderdeel “Switches: poorten en VLAN”: een overzicht van alle switches en fibers, en per switch een tekening van de poorten in de VLAN-kleuren met een tabel van poort, apparaat of kabel, naam, VLAN, modus, PoE, snelheid, universes en adres. Poortnamen die je zelf typte kun je weglaten.

</details>

## 0.11.3 — 2026-10-07

- Network page, port planning: the SFP / fibre ports are tiles too, with their real numbers. A port with a fibre cable is a trunk by itself; pick another VLAN, Trunk or Automatic to change it.
- Per switch port you can now also set PoE (on / off) and speed, in the bar above the ports (then drag over ports) or in the detail of a port.
- Copy the port settings of one switch to other switches (VLAN / trunk, PoE and speed, SFP ports, only the ports changed by hand). Port names are only copied when you choose so, because they differ with network cables and nodes. Nodes can be copied too: protocol and direction, names and universes on request. Nothing is sent; it fills the plan.
- Node ports: direction now has the same choices as on Network config (Output, Input, Off).
- Network config and the Align tool: “Fill in from the plan” also sets PoE, speed and the SFP ports, and a new tick “also set the port names” (on by default) lets you keep the names that are on the devices.

<details><summary>Nederlands</summary>

- Pagina Netwerk, poorten plannen: de SFP- / fiberpoorten zijn ook tegels, met hun echte nummers. Een poort met een fiberkabel is vanzelf een trunk; kies een ander VLAN, Trunk of Automatisch om dat te wijzigen.
- Per switchpoort kun je nu ook PoE (aan / uit) en snelheid instellen, in de balk boven de poorten (en dan over poorten slepen) of in het detail van een poort.
- Kopieer de poortinstellingen van één switch naar andere switches (VLAN / trunk, PoE en snelheid, SFP-poorten, alleen de poorten die je met de hand veranderde). Poortnamen worden alleen meegekopieerd als je dat kiest, want die verschillen door netwerkkabels en nodes. Nodes kun je ook kopiëren: protocol en richting, op verzoek namen en universes. Er wordt niets gestuurd; het vult het plan.
- Nodepoorten: de richting heeft nu dezelfde keuzes als op Netwerkconfig (Uitgang, Ingang, Uit).
- Netwerkconfig en de Uitlijntool: “Invullen vanuit plan” zet ook PoE, snelheid en de SFP-poorten, en met het nieuwe vinkje “zet ook de poortnamen” (standaard aan) kun je de namen laten staan die op de apparaten staan.

</details>

## 0.11.2 — 2026-10-07

- The films "Network" (part 5 of the build series) and "Power" are recorded again: they now show planning switch ports in advance with the VLAN bar, naming a port by hand, and the Han 16 outputs of the PD builder.

<details><summary>Nederlands</summary>

- De films "Network" (deel 5 van de bouwserie) en "Power" zijn opnieuw opgenomen: ze tonen nu het vooraf plannen van switchpoorten met de VLAN-balk, een poort met de hand een naam geven en de Han 16-uitgangen van de PD-bouwer.

</details>

## 0.11.1 — 2026-10-07

- Network page: plan the ports before any device is on the network. Pick a VLAN in the bar at the top (numbers and names), click or drag over the ports of a switch, and they get that VLAN; Trunk and Automatic are in the bar too. Click a port to give it a name by hand; without a name the automatic one (node or cable name) is used, and “Automatic names” brings those back. Nodes get the same: universe (next port can get the next universe), name, sACN / Art-Net and direction per DMX port.
- What you plan there is what “Fill in from the plan” puts on the real switches and nodes on the Network config page and in the Align tool, including hand-made VLANs, trunks, names and protocols. The plan is saved with the project.
- PD builder: Han 16 and Harting outputs (8 circuits, or any number), the phase an output starts on (so a PD with several Han outputs stays balanced), and an amp limit per phase for a whole output. The circuit limit follows the amps of the output. A Han 16 example can be added with one click. The PD pages and the booklet show as many rows as the output has circuits.
- PD builder, from earlier work now released: a phase per outlet, breaker groups that share a limit, the order of the outlets, a drawing of the front, group totals in the booklet, and the button on the Racks & DBs page.

<details><summary>Nederlands</summary>

- Pagina Netwerk: plan de poorten voordat er een apparaat op het netwerk hangt. Kies bovenaan in de balk een VLAN (nummers en namen), klik of sleep over de poorten van een switch en ze krijgen dat VLAN; Trunk en Automatisch staan ook in de balk. Klik een poort aan om hem met de hand een naam te geven; zonder naam geldt de automatische (node- of kabelnaam) en “Automatische namen” brengt die terug. Nodes krijgen hetzelfde: universe (de volgende poort kan het volgende universe krijgen), naam, sACN / Art-Net en richting per DMX-poort.
- Wat je daar plant is wat “Invullen vanuit plan” op de pagina Netwerkconfig en in de Uitlijntool op de echte switches en nodes zet, inclusief met de hand gemaakte VLAN’s, trunks, namen en protocollen. Het plan wordt met het project opgeslagen.
- PD-bouwer: Han 16- en Harting-uitgangen (8 circuits, of een ander aantal), de fase waarop een uitgang begint (zodat een PD met meerdere Han-uitgangen in balans blijft) en een ampèrelimiet per fase voor een hele uitgang. De circuitlimiet volgt de ampère van de uitgang. Een Han 16-voorbeeld voeg je met één klik toe. De PD-pagina’s en het boekje tonen zoveel rijen als de uitgang circuits heeft.
- PD-bouwer, eerder gemaakt en nu uitgebracht: een fase per uitgang, automaatgroepen die een limiet delen, de volgorde van de uitgangen, een tekening van de voorkant, groepstotalen in het boekje en de knop op de pagina Racks & DB’s.

</details>

## 0.11.0 — 2026-10-06

- New page Racks & DBs in the menu: the place where DBs are made and where the racks go in them. Add a DB or FOH, open the Rack Builder to make rack types, pick a DB and place racks, a custom rack or loose devices; the same planning as on a DimCity page, but always one click away.
- New film "DimCity PatchLab — a first look": two minutes, no step by step, a quick tour of the whole app (patch, racks, network, signal flow, power, going live with the Align tool, paperwork) in 2560x1440 with a soft music bed. Find it in Help, under Videos.
- Sending to the devices: first everything except the IP addresses goes to all devices, then the addresses go to all devices at the same moment, and each device is checked at its new address. A device this computer can no longer reach is marked as moved instead of failed; the button "Add address to this computer" gives the computer an address in that range (the system asks permission). The Align tool warns about it before sending.
- Finding devices: the part of the network around this computer is searched first, for every address the computer has, so a computer with two addresses in two ranges finds the devices in both. The search list was cut off after 65,536 addresses; that limit is gone.
- The Align tool puts devices that the plan has no place for at the end of the queue, and the video shows a node being aligned too.

<details><summary>Nederlands</summary>

- Nieuwe pagina Racks & DB’s in het menu: de plek waar DB’s worden gemaakt en waar de racks erin komen. Voeg een DB of FOH toe, open de Rack Builder om racktypen te maken, kies een DB en plaats racks, een eigen rack of losse apparaten; dezelfde planning als op de pagina van een DimCity, maar altijd één klik weg.
- Nieuwe film "DimCity PatchLab — een eerste blik": twee minuten, niet stap voor stap, een snelle rondgang door de hele app (patch, racks, netwerk, signaalstroom, stroom, live gaan met de Uitlijntool, papierwerk) in 2560x1440 met een zachte muziekbed. Te vinden in Help, onder Video’s.
- Sturen naar de apparaten: eerst gaat alles behalve de IP-adressen naar alle apparaten, daarna gaan de adressen op hetzelfde moment naar alle apparaten en wordt elk apparaat op zijn nieuwe adres gecontroleerd. Een apparaat dat deze computer niet meer bereikt, staat als verhuisd in plaats van mislukt; de knop "Adres toevoegen aan deze computer" geeft de computer een adres in dat bereik (het systeem vraagt toestemming). De Uitlijntool waarschuwt daarvoor vóór het sturen.
- Apparaten vinden: het deel van het netwerk rond deze computer wordt eerst doorzocht, voor elk adres dat de computer heeft, zodat een computer met twee adressen in twee bereiken de apparaten in beide vindt. De zoeklijst werd afgekapt na 65.536 adressen; die grens is weg.
- De Uitlijntool zet apparaten waar het plan geen plek voor heeft achteraan de rij, en de video laat ook een node uitlijnen zien.

</details>

## 0.10.0 — 2026-10-05

- New section Power (PDs and Socapex), a part of its own that you can try and check without touching the patch. Load a fixture sheet (CSV with Circuit Name = Socapex cable, Circuit Number = circuit, Wattage) on its own, build PD types like node types (Powerlock / CEE input; Socapex, CEE and Schuko outputs), add feeds (Powerlock runs that can loop on from each other) and PDs per DB, and let PatchLab put the cables on the PDs (blocks of 12 numbers).
- It works out the amps on L1 / L2 / L3 per circuit, Socapex, PD and feed (circuits 1-6 on L1 L2 L3 L1 L2 L3, watt / 230 V), and warns about a circuit above 16 A, a feed that is too heavy or uneven, cables not on a PD, PDs without a feed and fixtures without wattage. A PD opens like a page of the booklet.
- Booklet (PDF) for one DB or all DBs, portrait, with a cover, an overview per DB, a page per PD and a power summary.
- PDF export is now portrait by default (new projects; a project that already chose landscape keeps it).
- New video "Power: PDs and Socapex"; the PDF and sticker video was made again.

<details><summary>Nederlands</summary>

- Nieuwe sectie Stroom (PD’s en Socapex), een onderdeel op zich dat je kunt uitproberen en controleren zonder de patch aan te raken. Laad los een armaturenblad (CSV met Circuit Name = Socapex-kabel, Circuit Number = circuit, Wattage), bouw PD-typen zoals node-typen (Powerlock- of CEE-ingang; Socapex-, CEE- en Schuko-uitgangen), voeg voedingen (Powerlock-runs die door kunnen lopen) en PD’s per DB toe en laat PatchLab de kabels op de PD’s zetten (blokken van 12 nummers).
- Het rekent de ampère uit op L1 / L2 / L3 per circuit, Socapex, PD en voeding (circuit 1-6 op L1 L2 L3 L1 L2 L3, watt / 230 V) en waarschuwt bij een circuit boven 16 A, een te zware of scheve voeding, kabels niet op een PD, PD’s zonder voeding en armaturen zonder wattage. Een PD opent als een pagina uit het boekje.
- Boekje (PDF) voor één DB of alle DB’s, staand, met voorblad, een overzicht per DB, een pagina per PD en een powersamenvatting.
- PDF-export staat nu standaard staand (nieuwe projecten; een project dat al liggend koos houdt dat).
- Nieuwe video "Stroom: PD’s en Socapex"; de video over de PDF en de stickers is opnieuw gemaakt.

</details>

## 0.9.2 — 2026-10-05

- Devices appear one by one while PatchLab searches the network, instead of all at once at the end; each one is read as soon as it is found. The part of the network around this computer is searched first, so the devices in front of you show up within a second. The Align tool shows them one by one too.
- Apply, Apply all and Send config no longer ask for a confirmation. They send at once, read every device back and then show a window with every change that was made, per device (and the error, if one failed).
- Videos: "Align the devices and send the configuration" and "Network config" show the new way of sending.

<details><summary>Nederlands</summary>

- Apparaten verschijnen één voor één terwijl PatchLab het netwerk doorzoekt, in plaats van allemaal tegelijk aan het eind; elk apparaat wordt uitgelezen zodra het is gevonden. Het deel van het netwerk rond deze computer wordt eerst doorzocht, dus de apparaten voor je neus staan binnen een seconde in beeld. De Uitlijntool toont ze ook één voor één.
- Toepassen, Alles toepassen en Config sturen vragen niet meer om bevestiging. Ze sturen meteen, lezen elk apparaat terug en tonen daarna een venster met elke wijziging die is gedaan, per apparaat (en de fout, als er een mislukte).
- Video’s: "De apparaten uitlijnen en de configuratie sturen" en "Netwerkconfig" laten de nieuwe manier van sturen zien.

</details>

## 0.9.1 — 2026-10-04

- Videos brought up to date with the new workflow: the series Build a show now has ten parts (new: "9 · Align the devices and send the configuration" and "10 · The PDF and the stickers"), the Network config video shows the current page (V L A N brush, All settings, send to other devices), and the Tasks and Setup video talks about the ten steps.

<details><summary>Nederlands</summary>

- Video’s bijgewerkt voor de nieuwe werkwijze: de serie Een show bouwen heeft nu tien delen (nieuw: "9 · De apparaten uitlijnen en de configuratie sturen" en "10 · De PDF en de stickers"), de video Netwerkconfig toont de huidige pagina (VLAN-kwast, Alle instellingen, naar andere apparaten sturen) en de video Taken en Setup gaat over de tien stappen.

</details>

## 0.9.0 — 2026-10-04

- New: the Align tool. It finds every GigaCore and LumiNode, makes them blink one by one (the identify call of the devices), you press which place in the plan it is ("DB3-SW1") and the next one blinks. Then "Fill in from the plan" and "Send config" put names, IP addresses, VLANs and universes on all devices at once, with every change listed first. Network Config stays as it is.
- The Setup steps are clearer and in a better order: first the plan on paper (import, racks, sockets, nodes, switches, fibres, check), then the real devices (find and align, send the configuration), then print and share. Every step now says in three lines what it is, what you do and what comes next.
- Sending the configuration to the devices is one of the last steps, as it should be; the PDF, stickers and exchange moved to their own last step.

<details><summary>Nederlands</summary>

- Nieuw: de Uitlijntool. Hij vindt elke GigaCore en LumiNode, laat ze één voor één knipperen (de identify-aanroep van de apparaten), jij drukt welke plek in het plan het is ("DB3-SW1") en de volgende knippert. Daarna zetten "Invullen uit het plan" en "Config sturen" namen, IP-adressen, VLAN’s en universes in één keer op alle apparaten, met eerst een lijst van elke wijziging. Netwerkconfig blijft zoals het was.
- De Setup-stappen zijn duidelijker en in een betere volgorde: eerst het plan op papier (import, racks, aansluitingen, nodes, switches, fibers, controle), dan de echte apparaten (zoeken en uitlijnen, configuratie sturen), dan printen en delen. Elke stap zegt nu in drie regels wat het is, wat je doet en wat daarna komt.
- De configuratie naar de apparaten sturen is een van de laatste stappen, zoals het hoort; de PDF, stickers en uitwisseling staan in hun eigen laatste stap.

</details>

## 0.8.0 — 2026-10-04

- New: "All settings" on every GigaCore and LumiNode card in Network Config. It lists every setting the newest Luminex API files (GigaCore WebApi 1.5, LumiNode WebApi 2.9) allow to change, grouped in sections (Ports, PoE, VLAN groups, IGMP, SNMP, PTP, DHCP server, display, DMX, protocols, LEDs …) with a search box, the right control per setting (switch, list, number with limits) and a table per port / group / output.
- Per column an "all" button sets the same value on every row. Changes stay pending (marked) until you press Apply; risky or device-specific settings are marked.
- Send to other devices: copy your pending changes, or whole sections of one device, to any number of devices of the same kind at once (only where they differ; names, addresses and risky settings only when you tick them). It prepares the changes; Apply all sends them and every device is read back.
- Not in this editor: LumiNode network address, process-block wiring beyond the existing port editor, software upload, profiles and reboot / reset actions. Tested against simulated devices; check on a real device first.

<details><summary>Nederlands</summary>

- Nieuw: "Alle instellingen" op elke GigaCore- en LumiNode-kaart in Netwerkconfig. Het toont elke instelling die de nieuwste Luminex API-bestanden (GigaCore WebApi 1.5, LumiNode WebApi 2.9) laten veranderen, in onderdelen (Poorten, PoE, VLAN-groepen, IGMP, SNMP, PTP, DHCP-server, display, DMX, protocollen, LED's …) met zoekbalk, de juiste bediening per instelling (schakelaar, lijst, getal met grenzen) en een tabel per poort / groep / uitgang.
- Per kolom zet een "alle"-knop dezelfde waarde op elke rij. Wijzigingen blijven klaar staan (gemarkeerd) tot je op Toepassen drukt; risicovolle of apparaatspecifieke instellingen zijn gemarkeerd.
- Naar andere apparaten sturen: kopieer je klaargezette wijzigingen, of hele onderdelen van één apparaat, in één keer naar zoveel apparaten van hetzelfde soort als je wilt (alleen waar ze verschillen; namen, adressen en risicovolle instellingen alleen als je die aanvinkt). Dit zet de wijzigingen klaar; Alles toepassen stuurt ze en elk apparaat wordt teruggelezen.
- Niet in deze editor: netwerkadres van de LumiNode, process-block-koppelingen buiten de bestaande poort-editor, software-upload, profielen en herstart-/reset-acties. Getest met gesimuleerde apparaten; controleer eerst op een echt apparaat.

</details>

## 0.7.4 — 2026-10-04

- Trunk fixed after looking at a real GigaCore 20t: its built-in trunk (ISL) only carries the built-in VLAN groups, so a VLAN group made from the plan (like 1090) was missing on the fibre. PatchLab now adds the groups of the plan to that trunk, leaves its untagged VLAN alone, checks afterwards that the trunk really carries every VLAN, and otherwise uses a trunk of its own.
- The lights: the port lights follow the group colours only in the "groups" front-panel state, so the rainbow switches to it and back, and there are buttons Ports show group colours and Lights off.
- The link of a port is shown green unless it is down.

<details><summary>Nederlands</summary>

- Trunk gerepareerd na het bekijken van een echte GigaCore 20t: zijn ingebouwde trunk (ISL) bevat alleen de ingebouwde VLAN-groepen, dus een VLAN-groep uit het plan (zoals 1090) ontbrak op de fibre. PatchLab voegt de groepen uit het plan nu aan die trunk toe, laat de untagged VLAN ervan met rust, controleert achteraf dat de trunk echt elke VLAN draagt en gebruikt anders een eigen trunk.
- De lampjes: de poortlampjes volgen de groepskleuren alleen in de voorpaneelstand "groups", dus de regenboog zet het daarop en weer terug, en er zijn knoppen Poorten tonen groepskleuren en Lampjes uit.
- De link van een poort is groen tenzij hij down is.

</details>

## 0.7.3 — 2026-10-04

- Trunk checked after every change: when the switch answers ok to "assign ports to a trunk" but a port is not in the trunk, PatchLab tries the other documented way (port by port), logs what the switch reports for each port and tells you if it still did not work.
- Rainbow flow for the switch lights: the rainbow runs along the groups like a wave for a few seconds (stop any time), then the old colours come back. Ports follow the colour of their group, so a single port cannot get its own colour without moving to another group.

<details><summary>Nederlands</summary>

- Trunk na elke wijziging gecontroleerd: zegt de switch ok op "poorten aan een trunk toewijzen" maar zit een poort niet in de trunk, dan probeert PatchLab de andere gedocumenteerde manier (poort voor poort), logt wat de switch per poort meldt en zegt het als het nog steeds niet lukte.
- Regenboogstroom voor de lampjes van de switch: de regenboog loopt een paar seconden als een golf langs de groepen (stoppen kan altijd) en daarna komen de oude kleuren terug. Poorten volgen de kleur van hun groep, dus een losse poort kan geen eigen kleur krijgen zonder naar een andere groep te verhuizen.

</details>

## 0.7.2 — 2026-10-04

- Trunk reworked: fibre ports now go into the switch's own built-in trunk (which carries every VLAN) instead of a trunk of ours, so it behaves like a trunk made on the switch itself. The trunk is shown in words under the ports (ports, VLANs, untagged VLAN, changeable), the page recognises whether a switch lists group numbers or VLAN ids, warns about advanced mode (with a button to go to Luminex mode), and shows what the switch itself says per port.
- Every call to a switch is logged: under Last calls to this device you see (and can copy) each call and the answer, so a refusal by the switch can be seen at once.
- Rainbow for the switch lights: a Rainbow show runs the front-panel colours red → magenta and goes back, and Rainbow colours on the groups gives every group in use its own colour from left to right (with Colours back). The port lights follow the colour of their group; a single port cannot get a colour of its own.

<details><summary>Nederlands</summary>

- Trunk herzien: fibre-poorten gaan nu in de ingebouwde trunk van de switch zelf (die elke VLAN voert) in plaats van een trunk van ons, zodat het zich gedraagt als een trunk die op de switch zelf is gemaakt. De trunk wordt onder de poorten in woorden getoond (poorten, VLAN's, untagged VLAN, aanpasbaar), de pagina herkent of een switch groepsnummers of VLAN-id's opsomt, waarschuwt voor advanced-modus (met een knop naar Luminex-modus) en toont per poort wat de switch zelf zegt.
- Elke aanroep naar een switch wordt bijgehouden: onder Laatste aanroepen naar dit apparaat zie je (en kopieer je) elke aanroep en het antwoord, zodat een weigering door de switch meteen zichtbaar is.
- Regenboog voor de lampjes van de switch: een Regenboogshow laat de kleuren van het voorpaneel van rood → magenta lopen en gaat terug, en Regenboogkleuren op de groepen geeft elke gebruikte groep een eigen kleur van links naar rechts (met Kleuren terug). De poortlampjes volgen de kleur van hun groep; een losse poort kan geen eigen kleur krijgen.

</details>

## 0.7.1 — 2026-10-04

- Trunk fixed: fibre ports are now put in the trunk with the switch's own "assign ports to a trunk" call (instead of a plain group membership), the trunk carries all VLANs of the plan with the management VLAN untagged, and the switch is read back to check.
- Nothing is cut off any more: port tiles are bigger, names wrap over two lines, and show direction, protocol and VLAN / universe clearly.
- LumiNode, everything per port: name, direction (output / input / off), protocol (sACN or Art-Net) and universe, by brush or per port. Art-Net universe 10 is now sent as 10 and the node shows 10 (the shift by one is only used if you choose it). Changing the direction or protocol builds the new input / output and connects it through the process block, with every step in the preview.
- E-ink display of the GigaCore 20t: show your own text or a picture (JPG, PNG …, scaled to the display, black and white, dithered), send it first as a preview, then show it; back to the standard layout, hide the IP address, show the QR code.

<details><summary>Nederlands</summary>

- Trunk gerepareerd: fibre-poorten gaan nu in de trunk met de eigen aanroep van de switch "poorten aan een trunk toewijzen" (in plaats van een gewoon groepslidmaatschap), de trunk voert alle VLAN's van het plan met het beheer-VLAN untagged, en de switch wordt teruggelezen ter controle.
- Niets wordt meer afgekapt: poorttegels zijn groter, namen lopen over twee regels en tonen richting, protocol en VLAN / universe duidelijk.
- LumiNode, alles per poort: naam, richting (uitgang / ingang / uit), protocol (sACN of Art-Net) en universe, met de kwast of per poort. Art-Net-universe 10 wordt nu als 10 gestuurd en de node toont 10 (de verschuiving met één wordt alleen gebruikt als je die kiest). Een richting of protocol veranderen bouwt de nieuwe ingang / uitgang en koppelt die via het process block, met elke stap in het voorbeeld.
- E-ink-display van de GigaCore 20t: toon je eigen tekst of een afbeelding (JPG, PNG …, geschaald naar de display, zwart-wit, gedithered), stuur het eerst als voorbeeld en toon het dan; terug naar de standaardweergave, IP-adres verbergen, QR-code tonen.

</details>

## 0.7.0 — 2026-10-04

- New page Network Config: all your LumiNodes and GigaCore switches on one page. Discover finds them at once over the web API (the whole network of this computer, or a range you type), links each to a switch or node of the plan and reads it.
- Switches fold open into their ports. Pick a VLAN and click or drag over ports to give them that VLAN, like in Araneo; click a port for its name, PoE and speed; fibre ports go into the Fibre trunk. A VLAN of the plan the switch does not have yet is made for you.
- LumiNodes fold open into their DMX ports: pick a universe and click ports (the next click can give the next universe), and name the ports. New inputs are sACN. Everything is sent after a preview of every call, per device or all at once, and read back to check.
- The devices are called LumiNode and GigaCore, no longer Art-Net node; recognition and writing follow how the nodes really answer (software version call, IO 100000 = port 1, the whole IO sent back with rdm_universe, the output connected to its process block). The old dialog Devices on the network is replaced by this page.

<details><summary>Nederlands</summary>

- Nieuwe pagina Netwerkconfig: al je LumiNodes en GigaCore-switches op één pagina. Ontdekken vindt ze in één keer via de web-API (het hele netwerk van deze computer, of een bereik dat je typt), koppelt elk aan een switch of node uit het plan en leest hem uit.
- Switches klappen open tot hun poorten. Kies een VLAN en klik of sleep over poorten om ze dat VLAN te geven, zoals in Araneo; klik op een poort voor naam, PoE en snelheid; fibre-poorten gaan in de trunk Fibre. Een VLAN uit het plan dat de switch nog niet heeft wordt voor je aangemaakt.
- LumiNodes klappen open tot hun DMX-poorten: kies een universe en klik op poorten (de volgende klik kan het volgende universe geven) en geef de poorten een naam. Nieuwe ingangen zijn sACN. Alles wordt gestuurd na een voorbeeld van elke aanroep, per apparaat of allemaal tegelijk, en teruggelezen ter controle.
- De apparaten heten LumiNode en GigaCore, niet meer Art-Net-node; herkennen en schrijven volgen hoe de nodes echt antwoorden (aanroep van de softwareversie, IO 100000 = poort 1, de hele IO teruggestuurd met rdm_universe, de uitgang aan zijn process block gekoppeld). Het oude venster Apparaten op het netwerk is vervangen door deze pagina.

</details>

## 0.6.2 — 2026-10-04

- Discover: one overview of all Luminex switches and nodes on the network (scan of the networks of this computer or a range you type, plus Art-Net nodes), each linked to a switch or node of the plan automatically on IP address and then on name, with a button to open it.
- GigaCore switches, port by port: the button Ports… on a switch opens a table where you set for every port its name, its VLAN / group (a VLAN of the plan the switch does not have yet is made for you), PoE on or off and the speed. Changed rows are shaded, only the changed ports are sent, and the switch is read back to check.

<details><summary>Nederlands</summary>

- Ontdekken: één overzicht van alle Luminex-switches en -nodes op het netwerk (scan van de netwerken van deze computer of een bereik dat je typt, plus Art-Net-nodes), elk automatisch gekoppeld aan een switch of node uit het plan op IP-adres en daarna op naam, met een knop om hem te openen.
- GigaCore-switches, poort voor poort: de knop Poorten… bij een switch opent een tabel waarin je per poort de naam, het VLAN / de groep (een VLAN uit het plan dat de switch nog niet heeft wordt voor je aangemaakt), PoE aan of uit en de snelheid instelt. Gewijzigde rijen zijn gearceerd, alleen de gewijzigde poorten worden gestuurd en de switch wordt teruggelezen ter controle.

</details>

## 0.6.1 — 2026-10-04

- Luminex GigaCore (generation 2) switches over their web API: read the switch, compare it with the plan and send it — a group per VLAN with name and colour, every port in the group of its device and named after it, the fibre ports in a "Fibre" trunk with the management VLAN untagged, the device name and (if ticked) the IP address. You see every call before it is made, and the switch is read again afterwards to check.
- LumiNode / LumiCore over their web API: name, IP address and the universe of every DMX output (followed through its process block), also for nodes that do not answer Art-Net polls. Outputs with a shared or unknown set-up are left alone and explained.
- The network dialog gets the tabs LumiNode (HTTP) and Switches with user name, password and https, an address field for devices that still have another address, and an optional profile slot to save a switch configuration.

<details><summary>Nederlands</summary>

- Luminex GigaCore-switches (generatie 2) via hun web-API: lees de switch uit, vergelijk met het plan en stuur — een groep per VLAN met naam en kleur, elke poort in de groep van zijn apparaat en ernaar genoemd, de fibre-poorten in een trunk "Fibre" met het beheer-VLAN untagged, de apparaatnaam en (als aangevinkt) het IP-adres. Je ziet elke aanroep voordat hij gedaan wordt en de switch wordt daarna opnieuw uitgelezen ter controle.
- LumiNode / LumiCore via hun web-API: naam, IP-adres en het universe van elke DMX-uitgang (gevolgd via zijn process block), ook voor nodes die niet op Art-Net-polls antwoorden. Uitgangen met een gedeelde of onbekende opzet blijven ongemoeid en worden uitgelegd.
- Het netwerkvenster krijgt de tabbladen LumiNode (HTTP) en Switches met gebruikersnaam, wachtwoord en https, een adresveld voor apparaten die nog een ander adres hebben en een optioneel profielslot om een switchconfiguratie te bewaren.

</details>

## 0.6.0 — 2026-10-04

- New Tasks page: the next thing to do with a button that takes you there, the whole workflow as one line, a square for every DB and every step (click to go there), and the show checks. A short next-step bar sits on the Overview too.
- New card At a glance on every DimCity page: LK blocks and Veams with their socket and node, racks with their devices, nodes and splitters, and the network switches with addresses and fibres. Switches you add on the Network page show up there at once.
- QR codes with everything: a QR per DB and for the whole system holds sockets, nodes with IP, racks, switches and fibres as plain text, in numbered parts. Large view with copy / save as SVG, new sticker kinds (DB info QR, System QR) and a QR codes section in the PDF.
- Exchange with Lightwright and Vectorworks, both ways: export the patch (Circuit Name, Position, Universe) as a tab / CSV file, and import the file back — PatchLab matches on the circuit name, shows what differs and applies only what you tick.
- Devices on the network: scan for Art-Net nodes, match each with a node of the plan (IP, name, MAC), see what differs and send names and port universes (and, if you tick it, the IP address) after a preview; PatchLab scans again to check the result. Switches: reachability check and a configuration sheet. A simulated network is used outside the desktop app.
- Short names: every device type has a short name (automatic when empty, Fill short names for the existing ones) used in racks, the Signal Flow, the PDF and overviews, so long names are no longer cut off.
- Racks are zones: LK and Veam cables are short, so an LK or Veam only feeds nodes in the same rack; racks that stand on each other can be marked stacked. PatchLab warns when a rack has no node port of its own and offers a Fix button. A loose node now comes with an LK spider. Custom rack builds a rack of your own from the DimCity card or Setup.
- Signal Flow: the fibre overview moves a dragged switch live with its cables, and the Show switch no longer cuts off Fibres. Fixed the window overflowing sideways between 1380 and 1500 px. DBs without a number (FOH) get their own address number instead of sharing DB01's.
- New video library in full HD without text in the picture (subtitles via the CC button): the series Build a show, step by step (9 parts, starting from an empty project and the real CSV import) and 15 Tool guides.

<details><summary>Nederlands</summary>

- Nieuwe pagina Taken: het volgende dat je moet doen met een knop die je erheen brengt, de hele werkwijze als één lijn, een vakje voor elke DB en elke stap (klik om erheen te gaan) en de controles van de show. Op het Overzicht staat ook een korte balk met de volgende stap.
- Nieuwe kaart In één oogopslag op elke DimCity-pagina: LK-blokken en Veams met aansluiting en node, racks met hun apparaten, nodes en splitters, en de netwerkswitches met adressen en fibers. Switches die je op de Netwerk-pagina toevoegt staan er meteen.
- QR-codes met alles: een QR per DB en voor het hele systeem bevat aansluitingen, nodes met IP, racks, switches en fibers als platte tekst, in genummerde delen. Groot beeld met kopiëren / opslaan als SVG, nieuwe stickersoorten (DB-info QR, Systeem-QR) en een sectie QR-codes in de PDF.
- Uitwisselen met Lightwright en Vectorworks, beide kanten op: exporteer de patch (Circuit Name, Position, Universe) als tab- / CSV-bestand en importeer het bestand terug — PatchLab matcht op de circuit name, toont wat verschilt en past alleen toe wat je aanvinkt.
- Apparaten op het netwerk: scan op Art-Net-nodes, koppel elke aan een node uit het plan (IP, naam, MAC), zie wat verschilt en stuur namen en poortuniverses (en, als je het aanvinkt, het IP-adres) na een voorbeeld; PatchLab scant opnieuw om het resultaat te controleren. Switches: bereikbaarheidscontrole en een configuratieblad. Buiten de desktop-app wordt een gesimuleerd netwerk gebruikt.
- Korte namen: elk devicetype heeft een korte naam (automatisch als hij leeg is, Korte namen invullen voor de bestaande) die in racks, de Signaalstroom, de PDF en overzichten wordt gebruikt, zodat lange namen niet meer worden afgekapt.
- Rekken zijn zones: LK- en Veam-kabels zijn kort, dus een LK of Veam voedt alleen nodes in hetzelfde rek; rekken die op elkaar staan kun je als gestapeld markeren. PatchLab waarschuwt als een rek geen eigen nodepoort heeft en biedt een Oplossen-knop. Een losse node krijgt nu een LK-spin erbij. Eigen rek bouwt een eigen rek vanuit de DimCity-kaart of Setup.
- Signaalstroom: het fiberoverzicht verplaatst een gesleepte switch live met zijn kabels, en de Tonen-schakelaar kapt Fibers niet meer af. Het venster liep tussen 1380 en 1500 px opzij over de rand; dat is opgelost. DB's zonder nummer (FOH) krijgen een eigen adresnummer in plaats van dat van DB01 te delen.
- Nieuwe videobibliotheek in full HD zonder tekst in beeld (ondertitels via de CC-knop): de reeks Bouw een show, stap voor stap (9 delen, vanaf een leeg project en de echte CSV-import) en 15 Tool-uitleggen.

</details>

## 0.5.2 — 2026-10-08

- Fibre overview: a switch you drag now moves live and its cables follow while you drag, not only after you let go.
- Racks are zones: LK and Veam cables are short, so an LK or Veam on a rack socket only feeds nodes in the same rack. Racks that stand directly on top of each other can be marked "stacked on the rack above" (DimCity card and Setup) and then count as one. Between racks only network cables run. The patch warns when a rack has no free node port of its own.
- A node without a rack now comes with an LK spider automatically, and the check warns when a loose node has no LK or Veam spider.
- Custom rack: build a rack of your own straight from the DimCity card or from Setup — pick how many panels, nodes, splitters and switches, PatchLab places them. No article key needed (you can still add one in the Rack Builder).
- Short names: every device type in the Device Builder has a Short name (made automatically when empty; the button Fill short names writes them into all your current devices so you can adjust them). Racks, the Signal Flow, the PDF and the new overview use the short name, so long names are no longer cut off.
- New "At a glance" card at the top of every DimCity: the LK blocks and Veams with their socket and node, the racks with their devices, the nodes and splitters, and the network switches with their fibres — in one view. Switches you add on the Network page show up here.
- Signal Flow: the Show switch no longer cuts off "Fibres".

<details><summary>Nederlands</summary>

- Fiberoverzicht: een switch die je sleept beweegt nu live mee en de kabels volgen tijdens het slepen, niet pas na loslaten.
- Rekken zijn zones: LK- en Veam-kabels zijn kort, dus een LK of Veam op een rekaansluiting voedt alleen nodes in hetzelfde rek. Rekken die direct op elkaar staan kun je aanvinken als "gestapeld op het rek erboven" (DimCity-kaart en Setup); ze tellen dan als één. Tussen rekken lopen alleen netwerkkabels. De patch waarschuwt als een rek geen eigen vrije nodepoort heeft.
- Een node zonder rek krijgt nu automatisch een LK-spin erbij, en de controle waarschuwt als een losse node geen LK- of Veam-spin heeft.
- Eigen rek: bouw een eigen rek direct vanuit de DimCity-kaart of Setup — kies hoeveel panelen, nodes, splitters en switches, PatchLab plaatst ze. Geen artikelkey nodig (in de Rack Builder kun je die nog wel invullen).
- Korte namen: elk devicetype in de Device Builder heeft een Korte naam (automatisch gemaakt als hij leeg is; de knop Korte namen invullen zet ze in al je huidige devices zodat je ze kunt aanpassen). Racks, de Signaalstroom, de PDF en het nieuwe overzicht gebruiken de korte naam, dus lange namen worden niet meer afgekapt.
- Nieuwe kaart "In één oogopslag" bovenaan elke DimCity: de LK-blokken en Veams met hun aansluiting en node, de racks met hun devices, de nodes en splitters, en de netwerkswitches met hun fibers — in één overzicht. Switches die je op de Netwerk-pagina toevoegt staan er direct in.
- Signaalstroom: de Tonen-schakelaar kapt "Fibers" niet meer af.

</details>

## 0.5.1 — 2026-10-07

- New video tutorials with a spoken explanation (female English voice) and subtitles, in 720p: the whole workflow from the imported patch to the printed show in nine parts — Start, Racks and the advice, Couple LKs and Veams, Nodes, Network, Fibres, Signal Flow, the PDF and Stickers. Help > Video Tutorials plays them one after the other or one by one.
- The advice (best setup) now also shows on a DimCity that has no rack yet; before, it was hidden exactly then.

<details><summary>Nederlands</summary>

- Nieuwe video-uitleg met gesproken uitleg (Engelse vrouwenstem) en ondertiteling, in 720p: de hele workflow van de geïmporteerde patch tot de geprinte show in negen delen — Start, Racks en het advies, LK's en Veams koppelen, Nodes, Netwerk, Fibers, Signaalstroom, de PDF en Stickers. Help > Video-uitleg speelt ze achter elkaar of een voor een af.
- Het advies (beste setup) staat nu ook op een DimCity zonder rek; eerder was het juist dan verborgen.

</details>

## 0.5.0 — 2026-10-06

- VLANs: the VLAN list is now its own card on the Network page (tab VLAN & addresses) and is always there, also when the FENT scheme is off. Rename any VLAN, change its colour, reset it to the standard, or add your own VLAN (ID + name). Names and colours show in the port plan, on stickers and in the PDF.
- Background picture: much bigger sizes (up to 2000% on the slider, or type any percentage), a larger move range and a Fit to drawing button; large pictures are kept sharper.
- Advice: best setup per DimCity (Racks card and Setup). From the LKs, Veams, lines and universes it works out the block mode per LK, the LK / Veam4 panels (or loose spiders when a few Veams do not justify a panel), the nodes, whether a splitter saves space, and the rack size — using only the types in your Device Builder, with the reason for each choice. One button applies it as a rack made for the DimCity.
- Couple LKs and Veams: a table per DimCity shows where every LK and Veam sits and lets you choose a socket yourself, a loose spider, or Do not patch; the rest stays automatic. Everything automatic again with one button. Also in Setup.
- Setup follows the work now: Import → Racks and devices (with the advice) → Couple LKs and Veams → Nodes (nodes from the racks + CSV names) → Network → Fibres → Check.
- A Veam that sits on a Veam4 socket of a rack (or a loose Veam4 spider) is no longer shown as "Not linked": the Veam page, the sidebar, the overview counts and the DimCity page now count it as patched and say on which socket it sits.

<details><summary>Nederlands</summary>

- VLAN's: de VLAN-lijst is nu een eigen kaart op de pagina Netwerk (tab VLAN & adressen) en is er altijd, ook als het FENT-schema uit staat. Hernoem elk VLAN, wijzig de kleur, zet terug naar de standaard, of voeg je eigen VLAN toe (ID + naam). Namen en kleuren staan in het poortplan, op stickers en in de PDF.
- Achtergrondafbeelding: veel grotere formaten (tot 2000% op de schuif, of typ elk percentage), een groter verschuifbereik en een knop Aan tekening aanpassen; grote afbeeldingen blijven scherper.
- Advies: beste setup per DimCity (kaart Racks en Setup). Uit de LK's, Veams, lijnen en universes rekent het uit: de blokmodus per LK, de LK-/Veam4-panelen (of losse spinnen als een paar Veams geen paneel rechtvaardigen), de nodes, of een splitter ruimte bespaart, en de rekgrootte — met alleen de types uit je Device Builder en de reden bij elke keuze. Eén knop past het toe als een rek dat voor de DimCity is gemaakt.
- LK's en Veams koppelen: een tabel per DimCity laat zien waar elke LK en Veam zit en laat je zelf een aansluiting kiezen, een losse spin, of Niet patchen; de rest blijft automatisch. Met één knop weer alles automatisch. Ook in Setup.
- Setup volgt nu het werk: Importeren → Racks en apparaten (met het advies) → LK's en Veams koppelen → Nodes (nodes uit de racks + CSV-namen) → Netwerk → Fibers → Controle.
- Een Veam die op een Veam4-aansluiting van een rek (of een losse Veam4-spin) zit wordt niet meer als "Niet gekoppeld" getoond: de Veam-pagina, de zijbalk, de tellingen in het overzicht en de DimCity-pagina tellen hem nu als gepatcht mee en zeggen op welke aansluiting hij zit.

</details>

## 0.4.3 — 2026-10-05

- Background picture in the Signal Flow (floor plan, stage plot …): choose a picture, set opacity, size and position. It can be one picture for every view or its own picture for Everything, DMX, Network and Fibres (switch: Same picture on every view). It zooms and pans with the drawing, is saved with the project and is also in the saved image and the PDF.
- VLAN names can be changed: on the Network page, tab VLAN & addresses, type a new name in the VLAN table (empty = standard name). The new name is used everywhere (port plan, stickers, PDF).

<details><summary>Nederlands</summary>

- Achtergrondafbeelding in de Signaalstroom (plattegrond, stageplot …): kies een afbeelding en stel doorzichtigheid, grootte en positie in. Het kan één afbeelding voor elke weergave zijn of een eigen afbeelding voor Alles, DMX, Netwerk en Fibers (schakelaar: Zelfde afbeelding op elke weergave). Hij zoomt en schuift mee met de tekening, wordt met het project opgeslagen en staat ook in de opgeslagen afbeelding en de PDF.
- VLAN-namen kun je aanpassen: op de pagina Netwerk, tab VLAN & adressen, typ een nieuwe naam in de VLAN-tabel (leeg = standaardnaam). De nieuwe naam wordt overal gebruikt (poortplan, stickers, PDF).

</details>

## 0.4.2 — 2026-10-05

- Add a location anywhere: the + next to DimCities in the sidebar now has Add DB (next number), Add FOH (front of house) and Add location with a name; the Network page has + DB and + FOH next to the DimCity chips (as Setup already had).
- A switch that sits in a rack can now be removed on the Network page (button Remove from rack); before, only switches added to the DimCity itself had a Remove button.
- Nodes and splitters whose type no longer exists (old files) now show as a red card with a Remove button instead of staying invisible.

<details><summary>Nederlands</summary>

- Een locatie toevoegen kan overal: de + naast DimCities in de zijbalk heeft nu DB toevoegen (volgend nummer), FOH toevoegen (front of house) en Locatie met een naam toevoegen; de pagina Netwerk heeft + DB en + FOH naast de DimCity-chips (zoals Setup al had).
- Een switch die in een rek zit kan nu op de pagina Netwerk worden verwijderd (knop Uit rek halen); eerder hadden alleen switches die aan de DimCity zelf waren toegevoegd een knop Verwijderen.
- Nodes en splitters waarvan het type niet meer bestaat (oude bestanden) verschijnen nu als rode kaart met een knop Verwijderen, in plaats van onzichtbaar te blijven.

</details>

## 0.4.1 — 2026-10-05

- Luminex GigaCore 20t as a built-in 3U set, drawn like the real device (1U with display, knob and rear-port LEDs, etherCON 1-4, and the black panel with etherCON 5-16, opticalCON DUO 17-18 and FiberFox DUO 19-20). It can be placed in racks and chosen as a network switch in Setup; it cannot be changed in the Device Builder.
- Setup > Network per DB: besides a switch you can place a rack that has a switch in it.
- Fibres only fit ports with the same connector: opticalCON on opticalCON, FiberFox on FiberFox, SFP patch on SFP. Drawing, the form and Auto-assign all check it, and ports that do not fit are dimmed.
- Fibre overview: the switches of a location can be dragged to another place (for example side by side), and so can the location cards; the arrangement is saved with the project.
- Fibre overview: cables run in straight lines with right angles, end exactly on their port, and hop over each other with a small bridge where they cross.

<details><summary>Nederlands</summary>

- Luminex GigaCore 20t als ingebouwde 3U-set, getekend zoals het echte apparaat (1U met display, knop en rear-port-LED's, etherCON 1-4, en het zwarte paneel met etherCON 5-16, opticalCON DUO 17-18 en FiberFox DUO 19-20). Hij kan in racks worden geplaatst en in Setup als netwerkswitch worden gekozen; in de Device Builder is hij niet te wijzigen.
- Setup > Netwerk per DB: naast een switch kun je een rek plaatsen waar een switch in zit.
- Fibers passen alleen op poorten met dezelfde connector: opticalCON op opticalCON, FiberFox op FiberFox, SFP-patch op SFP. Tekenen, het formulier en Automatisch koppelen controleren dit, en poorten die niet passen worden gedimd.
- Fiber-overzicht: de switches van een locatie zijn te verslepen naar een andere plek (bijvoorbeeld naast elkaar), en de locatiekaarten ook; de indeling wordt met het project opgeslagen.
- Fiber-overzicht: kabels lopen in rechte lijnen met haakse hoeken, eindigen precies op hun poort en springen met een bruggetje over elkaar waar ze kruisen.

</details>

## 0.4.0 — 2026-10-04

- Fibre overview in the Signal Flow (Show > Fibres): every location on a circle with its switches and fibre ports; draw fibres from port to port with a cable picked from your stock.
- Fibre stock (how many of each cable you own) and **Auto-assign**: switches in one location are chained with the short cable, the locations are linked with the long one (ring or chain), using free ports with the right connector. Cable codes like OC250, FF250 and OC7,5 are used on drawings and labels.
- Luminex GigaCore 20t: 4 etherCON on the front, ports 5-16 on a panel, 17-18 opticalCON DUO and 19-20 FiberFox DUO; switch types now describe their front ports and the connector of every fibre port, and panel types can have etherCON / opticalCON / FiberFox sockets. Standard library: GigaCore 20t panel and a 3U set.
- Half-width devices (LumiNode 4) side by side in one U, with blind plates to fill the rest, in the Rack Builder, the Signal Flow, the DimCity page and the PDF.
- FOH (front of house) and extra DBs can be added in Setup.
- Setup returns to the same step after you close the Rack Builder or Device Builder, and the dropdowns keep your choice.
- DMX lines with a destination like "Node 401.1" are linked to the ports of the node (new Setup step and a dropdown on the node).
- Cable lengths may have half metres (7,5 m).
- The demo show has a FOH, three switches with fibre ports in DB01, a ring of fibres and node names from the CSV.

<details><summary>Nederlands</summary>

- Fiber-overzicht in de Signaalstroom (Tonen > Fibers): elke locatie op een cirkel met zijn switches en fiberpoorten; teken fibers van poort naar poort met een kabel uit je voorraad.
- Fibervoorraad (hoeveel je van elke kabel hebt) en **Automatisch koppelen**: switches in één locatie worden achter elkaar gezet met de korte kabel, de locaties worden verbonden met de lange (ring of ketting), met vrije poorten met de juiste connector. Kabelcodes als OC250, FF250 en OC7,5 staan op tekeningen en labels.
- Luminex GigaCore 20t: 4 etherCON op de voorkant, poort 5-16 op een paneel, 17-18 opticalCON DUO en 19-20 FiberFox DUO; switchtypes beschrijven nu hun voorpoorten en de connector van elke fiberpoort, en paneeltypes kunnen etherCON / opticalCON / FiberFox-aansluitingen hebben. Standaardbibliotheek: GigaCore 20t-paneel en een 3U-set.
- Halve devices (LumiNode 4) naast elkaar in één U, met blindplaten voor de rest, in de Rack Builder, de Signaalstroom, de DimCity-pagina en de PDF.
- FOH (front of house) en extra DB's toevoegen kan in Setup.
- Setup komt terug op dezelfde stap als je de Rack Builder of Device Builder sluit, en de keuzelijsten houden je keuze.
- DMX-regels met een bestemming als "Node 401.1" worden gekoppeld aan de poorten van de node (nieuwe Setup-stap en een keuzelijst op de node).
- Kabellengtes mogen halve meters hebben (7,5 m).
- De demo-show heeft een FOH, drie switches met fiberpoorten in DB01, een ring van fibers en nodenamen uit de CSV.

</details>

## 0.3.3 — 2026-10-04

- New **Network** page (own item in the sidebar): switches and ports, VLAN and addresses, fibres and an overview, per DimCity. The DimCity page only keeps a short summary with a link.
- New **Setup** wizard (toolbar button, also offered after an import): six steps in order — import, network per DB, racks, couple the LKs, fibres, check and output. Each step shows whether it is done, can be skipped, and the whole wizard can be stopped or started over at any time.
- Fibres are coupled on the Network page only; the Signal Flow displays them.
- The demo show now has a network switch per DB with the nodes coupled in order, followed by the Cat cables (C rows) and two fibre links between the DBs.
- Applying a rack as network plan keeps the IP addresses and VLANs you already filled in.
- Video tutorials with subtitles (no sound) in Help: a complete tour and one short video each for Import, Network, Racks, Couple the LKs, Fibres, PDF and Stickers, in Dutch and English (Help > Video Tutorials).
- Compact toolbar on narrower windows (icons only).

<details><summary>Nederlands</summary>

- Nieuwe pagina **Netwerk** (eigen item in de zijbalk): switches en poorten, VLAN en adressen, fibers en een overzicht, per DimCity. De DimCity-pagina houdt alleen een korte samenvatting met een link.
- Nieuwe **Setup**-wizard (knop in de werkbalk, ook aangeboden na een import): zes stappen op volgorde — importeren, netwerk per DB, racks, LK's koppelen, fibers, controle en uitvoer. Elke stap laat zien of hij klaar is, kan worden overgeslagen, en de hele wizard kun je op elk moment stoppen of opnieuw starten.
- Fibers koppel je alleen op de Netwerk-pagina; de Signaalstroom toont ze.
- De demo-show heeft nu per DB een netwerkswitch met de nodes op volgorde gekoppeld, daarna de Cat-kabels (C-regels) en twee fiberverbindingen tussen de DB's.
- Een rack toepassen als netwerkplan behoudt de IP-adressen en VLAN's die je al had ingevuld.
- Video-uitleg met ondertiteling (zonder geluid) in Help: een complete rondleiding en per onderdeel een korte video — Importeren, Netwerk, Racks, LK's koppelen, Fibers, PDF en Stickers — in het Nederlands en Engels (Help > Video-uitleg).
- Compacte werkbalk op smallere vensters (alleen pictogrammen).

</details>

## 0.3.2 — 2026-10-03

- Stickers on Herma A4 label sheets (laser printer): 4680 / 4690 / 4102 / 4112 and 4097 / 4232 / 4221, taken from the HERMA templates, plus custom sheets. Cable labels (both ends), panel connection labels, node ports, racks / nodes / switches / splitters and QR stickers, with company and show images, per DimCity, with a start position for part-used sheets and a calibration sheet.
- Network cables: CSV rows C101 / C101.1 (a Cat loom of 4 lines, VLAN in the third column) for each DB, shown on the DimCity page, in the patch list, the PDF and as stickers.
- Network switches per DimCity (and from the racks): nodes get switch ports in node number order, then the network cables. VLAN numbering like the Luminex GigaCore groups (Management 1, group N = N × 100, with their colours), switchable to the FENT numbers.
- Cables in the Device Builder (opticalCON, FiberFox, 4-core, singlemode, SFP patch) and fibre links between switch SFP ports, also between DBs, with a label on both ends.
- Signal Flow: network layer (switches, Cat cables, fibres) and a Show switch: All / DMX / Network. The PDF can print a network-only drawing too.
- Network: several addresses per device (management, lighting, scan) and the FENT scheme (v1.1) with one-click addressing of all nodes, checks, a VLAN table and a switch port plan with access/trunk and VLAN colours, also in the PDF and as switch port stickers.
- Festival wrapped (Help menu): a shareable card with the numbers of your show; save or copy it as an image.
- Signal Flow: "Share image" copies the drawing as a picture for a chat or e-mail.

<details><summary>Nederlands</summary>

- Stickers op Herma A4-etikettenvellen (laserprinter): 4680 / 4690 / 4102 / 4112 en 4097 / 4232 / 4221, overgenomen uit de HERMA-sjablonen, plus eigen vellen. Kabellabels (beide uiteinden), aansluitlabels paneel, nodepoorten, racks / nodes / switches / splitters en QR-stickers, met bedrijfs- en showafbeelding, per DimCity, met een startpositie voor deels gebruikte vellen en een kalibratieblad.
- Netwerkkabels: CSV-regels C101 / C101.1 (een Cat-loom van 4 lijnen, VLAN in de derde kolom) per DB, te zien op de DimCity-pagina, in de patchlijst, de PDF en als stickers.
- Netwerkswitches per DimCity (en uit de racks): nodes krijgen switchpoorten op volgorde van nodenummer, daarna de netwerkkabels. VLAN-nummering zoals de Luminex GigaCore-groepen (Management 1, groep N = N × 100, met hun kleuren), omschakelbaar naar de FENT-nummers.
- Kabels in de Device Builder (opticalCON, FiberFox, 4-core, singlemode, SFP-patch) en fiberverbindingen tussen SFP-poorten van switches, ook tussen DB's, met een label op beide uiteinden.
- Signaalstroom: netwerklaag (switches, Cat-kabels, fibers) en een schakelaar Tonen: Alles / DMX / Netwerk. De PDF kan ook een tekening met alleen het netwerk printen.
- Netwerk: meerdere adressen per apparaat (beheer, licht, scan) en het FENT-schema (v1.1) met één-klik adressering van alle nodes, controles, een VLAN-tabel en een switchpoortplan met access/trunk en VLAN-kleuren, ook in de PDF en als switchpoort-stickers.
- Festival wrapped (Help-menu): een deelbare kaart met de cijfers van je show; opslaan of kopiëren als afbeelding.
- Signaalstroom: "Afbeelding delen" kopieert de tekening als plaatje voor een chat of e-mail.

</details>

## 0.3.1 — 2026-10-02

- Signal Flow page (sidebar, Cmd/Ctrl+4): a drawing of how the data runs from the rack to every object. Hover a universe, a port, a line or a block to follow it with the data moving along; click to pin; give LK blocks your own name (issue #3).
- Racks in the Signal Flow are drawn like in the Rack Builder (rails, U numbers, the faces of nodes, splitters and panels with their sockets); the patch inside a rack lights up when you hover it. LK, Veam and DMX cables differ in thickness, DMX lines have the colour of their universe and every line leaves a block straight from its side.
- Signal Flow toolbar: arrow (select, move, rubber-band selection), hand (pan), zoom bar, Fit and Auto layout. Blocks never overlap and a rack moves as one. The arrangement and zoom are saved per DimCity with the project.
- Export PDF: new section "Signal flow drawing" that prints the drawing of every DimCity as arranged on the page.
- The app sidebar collapses to icons with the arrow at its top.

<details><summary>Nederlands</summary>

- Pagina Signaalstroom (zijbalk, Cmd/Ctrl+4): een tekening van hoe de data van het rek naar elk object loopt. Beweeg over een universe, een poort, een lijn of een blok om hem te volgen met bewegende data; klik om vast te zetten; geef LK-blokken een eigen naam (issue #3).
- Rekken in de Signaalstroom zijn getekend zoals in de Rack Builder (rails, U-nummers, de fronten van nodes, splitters en panelen met hun aansluitingen); de patch in het rek licht op als je eroverheen beweegt. LK-, Veam- en DMX-kabels verschillen in dikte, DMX-lijnen hebben de kleur van hun universe en elke lijn vertrekt recht uit de zijkant van een blok.
- Werkbalk Signaalstroom: pijl (selecteren, verplaatsen, selectie met kader), handje (verschuiven), zoombalk, Passend en Auto-indeling. Blokken komen nooit op elkaar en een rek verplaatst als geheel. De indeling en zoom worden per DimCity met het project opgeslagen.
- Export PDF: nieuwe sectie "Signaalstroom-tekening" die de tekening van elke DimCity print zoals hij op de pagina staat.
- De zijbalk van de app klapt in tot iconen met het pijltje bovenaan.

</details>

## 0.3.0 — 2026-10-02

- Demo show on the welcome screen: a complete festival show with racks, loose devices, network plan and PDF layout to explore.
- Tours to choose from: the full tour, or one about LK blocks, nodes & network, racks, or the PDF layout.
- Progress bar bottom-left with a checklist of what is still missing in the show; every item jumps to the right place.
- Standard device library with Luminex (LumiNode, GigaCore, LumiSplit) and ELC (dmXLAN nodes, switchGBx, DT splitters) types, standard panels and ready-made racks; Settings → Device library checks GitHub for a newer library, separately from app updates.
- Help: a manual inside the app (Help button, ? or F1) that opens on the chapter of the page you are on; also on GitHub as docs/USER_MANUAL.md.
- Request button: send a feature request, bug or question as a GitHub issue, with app version and page added automatically.
- Longer tour that also covers the DimCity page, racks, search, help and requests — in English and Dutch.
- Loose devices per DimCity: nodes and LK / Veam4 spiders without a rack; a spider can be pinned to a loose node.
- Every node shows which LK / Veam port (and location) is on each node port, in the app and on the PDF.
- PDF: racks are drawn as in the app (rails, U numbers, device faces, patched ports) with print-safe lines; node port list and loose devices; preset "Racks only" and a Print racks button.
- Report Builder: sections can be placed at a fixed X / Y position and width, or dragged in the preview on a 5 mm grid; line weight setting (light / normal / bold), default darker than before.
- Delete LK and Delete Veam, also for rows that came from a CSV; undo brings them back.
- Racks can be 1U; racks have an article key; node types have 1 or 2 Ethernet ports.

<details><summary>Nederlands</summary>

- Demo-show op het welkomstscherm: een complete festivalshow met racks, losse apparaten, netwerkplan en PDF-indeling om te verkennen.
- Rondleidingen om uit te kiezen: de volledige, of één over LK-blokken, nodes & netwerk, racks, of de PDF-opmaak.
- Voortgangsbalk linksonder met een checklist van wat er nog ontbreekt in de show; elk punt springt naar de juiste plek.
- Standaard devicebibliotheek met Luminex- (LumiNode, GigaCore, LumiSplit) en ELC-types (dmXLAN-nodes, switchGBx, DT-splitters), standaardpanelen en kant-en-klare racks; Instellingen → Devicebibliotheek controleert GitHub op een nieuwere bibliotheek, los van app-updates.
- Help: een handleiding in de app (Help-knop, ? of F1) die opent op het hoofdstuk van de pagina waar je bent; ook op GitHub als docs/USER_MANUAL.md.
- Request-knop: stuur een wens, fout of vraag als GitHub-issue, met app-versie en pagina automatisch erbij.
- Langere rondleiding die ook de DimCity-pagina, racks, zoeken, help en requests behandelt — in het Engels en Nederlands.
- Losse apparaten per DimCity: nodes en LK- / Veam4-spinnen zonder rek; een spin kan aan een losse node gehangen worden.
- Elke node toont welke LK- / Veam-poort (en locatie) op welke nodepoort zit, in de app en op de PDF.
- PDF: racks worden getekend zoals in de app (rails, U-nummers, device-faces, gepatchte poorten) met printvaste lijnen; nodepoortenlijst en losse apparaten; voorinstelling "Alleen racks" en een knop Racks printen.
- Rapportbouwer: secties kunnen op een vaste X- / Y-positie en breedte gezet worden, of in het voorbeeld gesleept op een raster van 5 mm; instelling lijndikte (licht / normaal / dik), standaard donkerder dan voorheen.
- LK verwijderen en Veam verwijderen, ook voor regels uit een CSV; ongedaan maken zet ze terug.
- Racks kunnen 1U zijn; racks hebben een artikelsleutel; nodetypes hebben 1 of 2 Ethernet-poorten.

</details>

## 0.2.0 — 2026-10-02

- Update check via GitHub Releases, with download and install from the app.
- Light theme and a Dutch interface (Settings → Language).
- Racks per DimCity with automatic LK37 / Veam4 patching, node colours, recommendations and "Use as network plan".
- Search everything with Cmd/Ctrl+K.
- Undo / redo with a readable history, fixable validation issues, autosave, backups and crash recovery.
- Report Builder: company brand tab with logo and watermark, movable cover image.
- Device Builder with nodes, splitters, switches, panels and racks; personal device library shared between shows.

<details><summary>Nederlands</summary>

- Updatecontrole via GitHub Releases, met downloaden en installeren vanuit de app.
- Licht thema en een Nederlandse interface (Instellingen → Taal).
- Racks per DimCity met automatische LK37- / Veam4-patching, nodekleuren, adviezen en "Gebruik als netwerkplan".
- Overal zoeken met Cmd/Ctrl+K.
- Ongedaan maken / opnieuw met leesbare geschiedenis, oplosbare validatiemeldingen, automatisch opslaan, back-ups en crashherstel.
- Rapportbouwer: tabblad huisstijl met logo en watermerk, verplaatsbare voorbladafbeelding.
- Device Builder met nodes, splitters, switches, panelen en racks; persoonlijke devicebibliotheek gedeeld tussen shows.

</details>

## 0.1.0 — 2026-10-01

- First release: CSV import, LK / Veam / DMX validation per DimCity, Veam links, block types, network planner, PDF report builder with templates.

<details><summary>Nederlands</summary>

- Eerste release: CSV-import, LK- / Veam- / DMX-validatie per DimCity, Veam-koppelingen, bloktypes, netwerkplanner, PDF-rapportbouwer met templates.

</details>
