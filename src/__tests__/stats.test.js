import { buildCompanies, completion, pct } from "../utils/stats";

const users = [
  { id: 1, company: { name: "Acme", catchPhrase: "a", bs: "b" }, website: "acme.io" },
  { id: 2, company: { name: "Acme", catchPhrase: "a", bs: "b" }, website: "acme.io" },
  { id: 3, company: { name: "Zeta", catchPhrase: "c", bs: "d" }, website: "zeta.io" },
];
const todos = [{ userId: 1, completed: true }, { userId: 2, completed: false }, { userId: 3, completed: true }];

describe("stats", () => {
  it("calculates percentages safely", () => { expect(pct(1, 4)).toBe(25); expect(pct(1, 0)).toBe(0); });
  it("calculates task completion", () => expect(completion(todos)).toBe(67));
  it("groups people into companies with completion", () => {
    const [acme, zeta] = buildCompanies(users, todos, [{ userId: 1 }, { userId: 3 }]);
    expect(acme.members).toHaveLength(2);
    expect(acme.completion).toBe(50);
    expect(zeta.completion).toBe(100);
    expect(acme.posts).toBe(1);
  });
});

import { nameFromEmail } from "../utils/format";
describe("nameFromEmail", () => {
  it("builds a readable name from an email", () => {
    expect(nameFromEmail("Eliseo@gardner.biz")).toBe("Eliseo Gardner");
    expect(nameFromEmail("jayne_kuhic@sydney.com")).toBe("Jayne Kuhic");
  });
});
