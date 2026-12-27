import {loadFont as loadPoppins} from "@remotion/google-fonts/Poppins";
import {loadFont as loadScheherazadeNew} from "@remotion/google-fonts/ScheherazadeNew";
const latin = loadPoppins("normal",{weights:["400","500","600","700","800"],subsets:["latin","latin-ext"]});
const arabic = loadScheherazadeNew("normal",{weights:["400","500","600","700"],subsets:["arabic"]});
export const FONTS = {sans:`"${latin.fontFamily}", "${arabic.fontFamily}", sans-serif`,arabic:`"${arabic.fontFamily}", serif`};
export const C={deep:"#05161A",mid:"#103138",panel:"#0B252D",panel2:"#153940",border:"#59766E",text:"#F8F5EE",muted:"#B9D0C8",mint:"#50D8B0",gold:"#E5B95C",azure:"#68C8F2",ink:"#071A1F"};
