// delivery.js - ითვლის მიტანის საფასურს და ადგენს, უფასოა თუ არა მიტანა.
// Rules: უფასოა წევრებისთვის ან >= 50 ლარზე; სხვა შემთხვევაში 3 + 0.5 * მანძილი.

// data
const orderTotal = 45;
const distanceKm = 10;
const isMember = false;

// calculation
const deliveryFee = 3 + distanceKm * 0.5;

// decision
let finalFee = deliveryFee;

if (isMember || orderTotal >= 50) {
  finalFee = 0;
} else {
  finalFee = deliveryFee;
}

// result
const total = orderTotal + finalFee;
console.log(`შეკვეთის ჯამი ${orderTotal} ლარი, მანძილი ${distanceKm} კმ, მიტანა ${finalFee} ლარი, სულ გადასახდელია ${total} ლარი.`);