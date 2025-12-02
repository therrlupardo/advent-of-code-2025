import { describe, expect, it, test } from "vitest";
import { areAllSignsTwoPairs, isInvalidIdPart2, solveTask1, solveTask2 } from "./day2.ts";

// region test data
const TEST_INPUT = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
1698522-1698528,446443-446449,38593856-38593862,565653-565659,
824824821-824824827,2121212118-2121212124`;

const FULL_INPUT = `503950-597501,73731-100184,79705998-79873916,2927-3723,35155-50130,52-82,1139-1671,4338572-4506716,1991-2782,1314489-1387708,8810810-8984381,762581-829383,214957-358445,9947038-10058264,4848455367-4848568745,615004-637022,5827946-5911222,840544-1026063,19-46,372804-419902,486-681,815-1117,3928-5400,28219352-28336512,6200009-6404247,174-261,151131150-151188124,19323-26217,429923-458519,5151467682-5151580012,9354640427-9354772901,262-475,100251-151187,5407-9794,8484808500-8484902312,86-129,2-18`;
// endregion test data

describe('Day 2', () => {
    describe('Task 1', () => {
        it('should solve test data', () => {
            expect(solveTask1(TEST_INPUT)).toBe(1227775554)
        })
        it('should solve test data', () => {
            expect(solveTask1(FULL_INPUT)).toBe(29940924880)
        })

        test.each([
            ['11', true],
            ['12', false]
        ])('Should validate %s as %s', (input, expected) => {
            expect(areAllSignsTwoPairs(input)).toBe(expected);
        });

        test.each([
            ['11-22', 33],
            ['95-115', 99],
            ['998-1012', 1010],
            ['1188511880-1188511890', 1188511885],
            ['222220-222224', 222222],
            ['1698522-1698528', 0],
            ['446443-446449', 446446],
            ['38593856-38593862', 38593859],
            ['565653-565659', 0],
            ['824824821-824824827', 0],
            ['2121212118-2121212124', 0]
        ])('Should solve entry %s as %s', (input, expected) => {
            expect(solveTask1(input)).toEqual(expected);
        })
    })
    describe('Task 2', () => {
        it('should solve test data', () => {
            expect(solveTask2(TEST_INPUT)).toBe(4174379265)
        })
        it('should solve test data', () => {
            expect(solveTask2(FULL_INPUT)).toBe(48631958998)
        })

        test.each([
            ['11', true],
            ['12', false],
            ['12341234', true],
            ['123123123', true],
            ['1212121212', true],
            ['1111111', true],
            ['1111211', false],
            ['2121212121', true],
            ['824824824', true]
        ])('Should validate %s as %s', (input, expected) => {
            expect(isInvalidIdPart2(input)).toBe(expected);
        });

        test.each([
            ['11-22', 33],
            ['95-115', 210],
            ['998-1012', 2009],
            ['1188511880-1188511890', 1188511885],
            ['222220-222224', 222222],
            ['1698522-1698528', 0],
            ['446443-446449', 446446],
            ['38593856-38593862', 38593859],
            ['565653-565659', 565656],
            ['824824821-824824827', 824824824],
            ['2121212118-2121212124', 2121212121]
        ])('Should solve entry %s as %s', (input, expected) => {
            expect(solveTask2(input)).toEqual(expected);
        })
    })
})

