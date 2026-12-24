import { corridorcreditGuard } from "../src/corridorcredit.mjs";
import assert from "node:assert/strict";

assert.equal(corridorcreditGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(corridorcreditGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("CorridorCredit guard OK");
