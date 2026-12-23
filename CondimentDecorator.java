import java.util.Objects;

public abstract class CondimentDecorator extends Beverage {
    protected final Beverage beverage;

    protected CondimentDecorator(Beverage beverage) {
        this.beverage = Objects.requireNonNull(beverage, "Beverage is required");
    }

    @Override
    public abstract String getDescription();
}
