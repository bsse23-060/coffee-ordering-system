public final class CoffeeOrderingTest {
    private static void assertPrice(Beverage beverage, int expected) {
        if (beverage.costCents() != expected) {
            throw new AssertionError("Wrong price: " + beverage.costCents() + " expected " + expected);
        }
    }

    public static void main(String[] args) {
        assertPrice(new Espresso(), 225);
        assertPrice(new DarkRoast(), 125);
        assertPrice(new Decaf(), 125);
        assertPrice(new HouseBlend(), 50);
        assertPrice(new Whip(new Mocha(new Mocha(new DarkRoast()))), 245);
        assertPrice(new Milk(new Whip(new Mocha(new Soy(new HouseBlend())))), 165);
        Beverage base = new HouseBlend();
        Beverage order = new Mocha(new Mocha(base));
        assertPrice(base, 50);
        assertPrice(order, 150);
        if (!order.getDescription().equals("HOUSE-BLEND COFFEE, +MOCHA, +MOCHA")) {
            throw new AssertionError("Decorator order and repeat must be preserved");
        }
        try { new Milk(null); throw new AssertionError("Null base accepted"); }
        catch (NullPointerException expected) { }
        System.out.println("CoffeeOrderingTest: all 10 assertions passed");
    }
}
