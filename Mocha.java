public class Mocha extends CondimentDecorator {
	public Mocha(Beverage beverage) {
		super(beverage);
	}
 
	public String getDescription() {
		return beverage.getDescription() + ", +MOCHA";
	}
 
	public int costCents() {
		return Math.addExact(50, beverage.costCents());
	}
}
