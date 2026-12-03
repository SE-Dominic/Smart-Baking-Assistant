// @vitest-environment node
import { supabase } from "../lib/supabaseClient";

describe("TC-001 Database connection (Supabase)", () => {
  it("TC-001a connects and reads rows from the recipes table", async () => {
    const { data, error } = await supabase
      .from("recipe")      // ADAPT: real table name
      .select("*")
      .limit(5);

    expect(error).toBeNull();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  }, 10000);

  it("TC-001b returns recipes with the expected fields", async () => {
    const { data, error } = await supabase
      .from("recipe")
      .select("id, title")  // ADAPT: two real column names
      .limit(1);

    expect(error).toBeNull();
    expect(data[0]).toHaveProperty("id");
    expect(data[0]).toHaveProperty("title");
  }, 10000);
});