import Validator from "../validator";

test.each([
    ["Lexus-777___I", true], 
    ["Лёхус-777___I", false],
    ["Lexus7777", false],
    ["1Lexus", false],
    ["Lexus1", false],
    ["_Lexus", false],
    ["Lexus_", false],
    ["-Lexus", false],
    ["Lexus-", false],
])("testing working status of Validator class", (imported, expected) => {
    const validator = new Validator();
    expect(validator.validateUsername(imported)).toBe(expected);
});