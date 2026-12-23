public abstract class Beverage {
    protected String description = "Unknown Beverage";

    public String getDescription() {
        return description;
    }

    /** Prices are represented exactly in cents. */
    public abstract int costCents();

    /** Compatibility accessor for callers of the original demonstration. */
    public final double cost() {
        return costCents() / 100.0;
    }
}
