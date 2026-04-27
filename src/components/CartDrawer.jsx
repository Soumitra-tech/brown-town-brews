import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

const CartDrawer = ({ open, onClose, items, onUpdateQuantity, onRemove }) => {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayment = () => {
    const options = {
      key: "rzp_test_Si3GIfzpH4Wqyx",
      amount: total * 100,
      currency: "INR",
      name: "Brown Town Brews",
      description: "Food & Beverage Order",
      handler: function (response) {
        alert("✅ Payment Successful! ID: " + response.razorpay_payment_id);
        onClose();
      },
      theme: { color: "#92400e" },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-[60]"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-background border-l border-border z-[70] flex flex-col"
          >

            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="font-playfair text-xl font-bold text-foreground flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-gold" />
                Your Order
              </h2>

              <button
                onClick={onClose}
                className="p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>Your cart is empty</p>
                  <p className="text-sm mt-1">
                    Add items from the menu to get started
                  </p>
                </div>
              )}

              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 bg-card rounded-xl p-3 border border-border"
                >
                  {/* Image or diet icon */}
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-muted flex items-center justify-center shrink-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl">
                        {item.diet === "veg" ? "🌱" : "🍗"}
                      </span>
                    )}
                  </div>

                  {/* Item info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm truncate">
                      {item.name}
                    </p>
                    <p className="text-gold text-sm font-medium">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="p-1 rounded bg-muted text-foreground hover:bg-muted/80"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>

                    <span className="w-6 text-center text-sm font-medium text-foreground">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="p-1 rounded bg-muted text-foreground hover:bg-muted/80"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => onRemove(item.id)}
                    className="p-1 text-muted-foreground hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-border space-y-3">
                <div className="flex justify-between text-lg font-semibold text-foreground">
                  <span>Total</span>
                  <span className="text-gold">₹{total}</span>
                </div>

                {/* 👇 Only this button changed */}
                <Button
                  onClick={handlePayment}
                  className="w-full bg-gold text-accent-foreground hover:bg-gold/90 font-semibold py-6 text-base"
                >
                  Proceed to Pay ₹{total}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  You'll be redirected to our delivery partner
                </p>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
