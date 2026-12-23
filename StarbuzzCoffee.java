import java.util.Locale;

public class StarbuzzCoffee {
    private static void print(Beverage beverage) {
        System.out.printf(Locale.ROOT, "%s $%d.%02d%n", beverage.getDescription(),
                beverage.costCents() / 100, beverage.costCents() % 100);
    }

    public static void main(String[] args) {
        print(new Espresso());
        print(new Whip(new Mocha(new Mocha(new DarkRoast()))));
        print(new Whip(new Mocha(new Soy(new HouseBlend()))));
    }
}
