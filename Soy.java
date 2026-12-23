public class Soy extends CondimentDecorator {
	public Soy(Beverage beverage) {
		super(beverage);
	}

	public String getDescription() {
		return beverage.getDescription() + ", +SOY";
	}

	public int costCents() {
		return Math.addExact(25, beverage.costCents());
	}
}
