public class Whip extends CondimentDecorator {
	public Whip(Beverage beverage) {
		super(beverage);
	}
 
	public String getDescription() {
		return beverage.getDescription() + ", +WHIP";
	}
 
	public int costCents() {
		return Math.addExact(20, beverage.costCents());
	}
}
