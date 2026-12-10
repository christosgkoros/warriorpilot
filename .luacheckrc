-- luacheck config. The addon is Lua 5.1 running against the WoW API, so the
-- game's globals are declared here instead of being flagged as undefined.
std = "lua51"
max_line_length = false -- StyLua owns line length
self = false -- an unused `self` in a method is fine (common in the WoW mock)

-- Globals the addon defines: SavedVariables and its slash command.
globals = {
    "WarriorPilotLiteDB",
    "SlashCmdList",
    "SLASH_WARRIORPILOTLITE1",
    "SLASH_WARRIORPILOTLITE2",
}

-- WoW API, frames and constants the addon reads.
read_globals = {
    -- Namespaced APIs
    "C_ClassTalents",
    "C_Container",
    "C_Item",
    "C_Minimap",
    "C_QuestLog",
    "C_SpecializationInfo",
    "C_Spell",
    "C_Timer",
    "C_Traits",
    "C_UnitAuras",
    -- Global functions
    "CreateFrame",
    "date",
    "GetBuildInfo",
    "GetContainerNumFreeSlots",
    "GetInventoryItemDurability",
    "GetInventoryItemID",
    "GetItemCount",
    "GetItemInfoInstant",
    "GetMaxPlayerLevel",
    "GetNumQuestLogEntries",
    "GetNumTalentTabs",
    "GetNumTalents",
    "GetQuestLogTitle",
    "GetSpellInfo",
    "GetTalentInfo",
    "GetTalentPrereqs",
    "GetTalentTabInfo",
    "GetTime",
    "GetUnspentTalentPoints",
    "InCombatLockdown",
    "IsInGroup",
    "IsPlayerSpell",
    "IsQuestFlaggedCompleted",
    "issecretvalue",
    "PlaySound",
    "RaidNotice_AddMessage",
    "UnitAffectingCombat",
    "UnitBuff",
    "UnitCanAttack",
    "UnitCastingInfo",
    "UnitChannelInfo",
    "UnitCharacterPoints",
    "UnitClass",
    "UnitClassification",
    "UnitExists",
    "UnitFactionGroup",
    "UnitGUID",
    "UnitHealth",
    "UnitHealthMax",
    "UnitIsDead",
    "UnitIsDeadOrGhost",
    "UnitIsUnit",
    "UnitLevel",
    "UnitPower",
    "UnitPowerMax",
    "UnitThreatSituation",
    "UnitXP",
    "UnitXPMax",
    -- Frames and fonts
    "ChatFontNormal",
    "DEFAULT_CHAT_FRAME",
    "RaidWarningFrame",
    "UIErrorsFrame",
    "UIParent",
    -- Constants
    "LOOT_ITEM_SELF",
    "LOOT_ITEM_SELF_MULTIPLE",
    "NUM_BAG_SLOTS",
    "PLAYER_TALENTS_PER_TIER",
    "SOUNDKIT",
    "STANDARD_TEXT_FONT",
    -- Other addons (optional dependency in the TOC)
    "TrainerSpellsBuiltin",
}
