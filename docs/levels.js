// Each entry refers to a zero-based exercise in the book's original sequence.
const challenges=[
[8,'One step closer','Each snake wants the apple one square to the right of its number.','Add one to x. The plus sign is +.',[1,3,0,4,2]],
[6,'Hold your ground','Send each snake to the column marked with its own number.','A variable can be an expression all by itself.',[4,0,2,1,3]],
[7,'Far end of the trail','All five apples are at the largest value a byte can hold. Ignore x.','The first byte is zero. There are 256 values.'],
[9,'Two by two','Turn x apples into pairs. Return the number of complete pairs.','Divide by two. Byte division drops the remainder.',[2,7,5,0,10]],
[16,'Seven in reserve','Add seven reserved seats to each booking of x seats.','The largest valid input is 248. Seven more reaches 255.'],
[17,'A lighter load','Nine apples have already been delivered. Return the number left from x.','Subtract nine from x. The lower bound keeps this safe.'],
[18,'Mirror trail','Reflect each number across the byte range. Send 0 to 255 and 255 to 0.','Find the value that adds up to 255 with x.'],
[19,'Three plus one','Pack three apples for every snake, then add one spare apple.','Multiply x by three before adding the spare.'],
[26,'Square orchard','An orchard has x rows of x trees. Return its tree count.','Use the same variable on both sides of * .'],
[27,'Half again','Take x steps, then another half of x rounded down.','Integer division happens before addition.'],
[29,'Read the trail sign','Return the tens digit of x. For 237 the destination is 3.','Drop the ones digit with / 10. Keep the last digit with % 10.'],
[39,'Odd tracks','Return 1 if x is odd and 0 if it is even.','The remainder after division by 2 is the parity bit.'],
[46,'Empty basket','Spend all x tickets. Return the number of unused tickets.','Every input has the same answer.'],
[47,'Seeing double','Give each snake two copies of its original number and add them together.','Both terms can refer to x.'],
[48,'The bigger share','Split x apples as evenly as possible. Return the larger share.','Give the other snake the smaller half. Keep the rest.'],
[49,'Baskets of five','Fill as many five-apple baskets as possible. Return the leftovers.','Use the remainder operator with five.'],
[56,'One more passenger','A queue of length x grows by one. Return its new length.','This is the same operation as your first trip through the canyon.'],
[58,'Room for more','A crate holds 64 apples. There are x inside. Return its free space.','Capacity minus current contents gives the remaining space.'],
[66,'Even footing','Round x down to the closest even byte. Keep even inputs unchanged.','Subtract the parity bit.'],
[67,'Climb to even','Round x up to the nearest even byte. Leave even inputs alone.','Add the parity bit. The domain excludes 255.'],
[69,'Six at a time','Return the largest multiple of six that is at most x.','Count complete groups, then recover the number in those groups.'],
[76,'The long walk','You have walked x steps out of 120. How many steps remain?','Start from the total distance and subtract completed steps.'],
[77,'Back one','Move one position backward. The smallest starting value is 1.','Every valid input is positive.'],
[36,'The eighty fence','Keep x when it is below 80. For larger readings, stop at 80.','Use if x < 80 { … } else { … } to choose the smaller value.',[44,0,80,20,255]],
[37,'The high road','Return the larger of x and 30.','Choose 30 when x is smaller. Otherwise keep x.'],
[38,'Distance to camp','Camp is at 100. Return the distance to camp from either side.','Subtract the smaller number from the larger. Split at 100.'],
[57,'Last one out','Remove one item from a stack of size x. Leave an empty stack alone.','Check for zero before subtracting.'],
[59,'Eight at most','Eat up to eight apples. Return the number left from x.','Fewer than eight apples means no leftovers.'],
[68,'Between the gates','Keep x between 10 and 90. Move anything outside to the nearer endpoint.','Nest a second if expression inside the else branch.'],
[78,'Three more steps','Advance by three, stopping at 99 if you would pass it.','Above 96 the result must be 99.'],
[86,'Overflow lookout','Return 1 when adding eight to x would overflow. Return 0 otherwise.','Compare x to 255 minus eight before any addition.'],
[87,'Divide the supplies','Return 200 divided by x. For an empty group, return 255.','Guard zero before dividing.'],
[88,'Around the bend','Add one to x. Wrap 255 back to zero without overflowing.','Handle 255 separately. Do not compute 256.'],
[89,'Safe landing','Return 1 if x is a valid index in a list of length 17, else 0.','The last valid index is 16.'],
[28,'Carpool','Find the fewest four-seat cars needed for x passengers.','For a nonempty group, number the last passenger x − 1. Divide by four and count the first car.'],
[79,'Halfway home','How many whole-number divisions by two does it take to reduce x to zero?','Separate zero, one, two to three, and four to seven.'],
[96,'Fill the tank','The tank holds 60 units. Add 12 to x without exceeding capacity.','A starting level of 48 leaves exactly enough room.'],
[97,'Over the rim','Add 12 units to a tank of capacity 60. Return only the spilled amount.','At 48 or below nothing spills. Above that count the excess.'],
[98,'A full hundred','Convert x out of 60 to an integer percentage. Round down and avoid overflow.','Reduce 100/60 to 5/3. Split x into groups of three and the remainder before multiplying.'],
[99,'The last crossing','Add 12 units to x, stop at 60, then spend five. Return the final amount.','Above 48 you always end at 55. Otherwise combine the two changes.']
];
function setupLevel(n,tasks,parser){
 const [id,title,mission,hint,inputs]=challenges[n], task=tasks[id];
 const {lo,hi}=task,ref=parser(task.solution);
 const sample=inputs||[lo,Math.floor((lo+hi)/2),lo+1,hi,hi-1];
 const targets=sample.map(ref);
 const values=new Set(targets);
 for(const v of [0,1,2,3,4,5,10,20,50,100,150,200,255])if(values.size<6)values.add(v);
 const cols=[...values].sort((a,b)=>a-b);
 return {id,title,mission,hint,sample,cols,targets,task};
}
if(typeof module!=='undefined')module.exports={setupLevel,challenges};
