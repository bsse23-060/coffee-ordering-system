public class Milk extends CondimentDecorator {
	public Milk(Beverage beverage) {
		super(beverage);
	}

	public String getDescription() {
		return beverage.getDescription() + ", +MILK";
	}

	public int costCents() {
		return Math.addExact(20, beverage.costCents());
	}
}
