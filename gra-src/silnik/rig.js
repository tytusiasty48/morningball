/* Światło „trzypunktowe” względem kamery (30.12, etap 4), tylko na postaciach: dwa światła krawędziowe zza zawodnika (chłodne i w barwie gospodarzy, jak odblask
   pasów LED) oraz miękkie doświetlenie od strony kamery, żeby twarze nie ginęły w cieniu. W transmisji ledwo widoczne, w zbliżeniach mocniejsze. Kierunki są
   w układzie kamery, więc nic nie trzeba przeliczać, a parkiet i hala się nie zmieniają. Umowne: prawdziwe hale świecą z dachu ze wszystkich stron. */
import {Vector3, Color} from "three";
const n = (x, y, z) => new Vector3(x, y, z).normalize();
export const RIG = {rd1: {value: n(-0.62, 0.42, -0.62)}, rd2: {value: n(0.78, 0.12, -0.58)}, rd3: {value: n(0.42, 0.42, 0.80)}, rc1: {value: new Color(0, 0, 0)}, rc2: {value: new Color(0, 0, 0)}, rc3: {value: new Color(0, 0, 0)}};
export const RIG_PARS = "uniform vec3 rd1, rd2, rd3, rc1, rc2, rc3;\n";
/* occ: zasłonięcie (wyrażenie GLSL), gl: siła połysku materiału; połysk liczony z chropowatości, więc spocona skóra świeci mocniej niż sucha */
export const RIG_GLSL = (occ, gl) => ` { vec3 nV = normalize(normal), vV = normalize(vViewPosition); float ed_ = pow(1.0 - clamp(dot(nV, vV), 0.0, 1.0), 2.0);
  vec3 rg_ = (rc1 * smoothstep(-0.05, 0.80, dot(nV, rd1)) + rc2 * smoothstep(-0.05, 0.80, dot(nV, rd2))) * ed_;
  totalEmissiveRadiance += ((diffuseColor.rgb * 0.85 + 0.045) * rg_ + diffuseColor.rgb * rc3 * (0.30 + 0.70 * max(dot(nV, rd3), 0.0))) * ${occ || "1.0"};
  float gs_ = 1.0 - clamp(roughnessFactor, 0.0, 1.0), pw_ = exp2(1.6 + 6.4 * gs_); vec3 sp_ = rc1 * pow(max(dot(nV, normalize(rd1 + vV)), 0.0), pw_) + rc2 * pow(max(dot(nV, normalize(rd2 + vV)), 0.0), pw_) + rc3 * 1.6 * pow(max(dot(nV, normalize(rd3 + vV)), 0.0), pw_);
  totalEmissiveRadiance += sp_ * (0.02 + 0.55 * gs_ * gs_) * ${gl || "0.6"} * ${occ || "1.0"}; }`;
const cool = new Color("#dbe6ff"), warm = new Color("#fff1e2"), tmp = new Color();
export function setRig(k, team) { // k: 0 transmisja … 1 zbliżenie; team: barwa hali
  RIG.rc1.value.copy(cool).multiplyScalar(0.40 + 1.10 * k); tmp.set(team || "#ffffff").lerp(warm, 0.45); const m = Math.max(tmp.r, tmp.g, tmp.b, 0.05); RIG.rc2.value.copy(tmp).multiplyScalar((0.22 + 0.68 * k) / m); RIG.rc3.value.copy(warm).multiplyScalar(0.10 + 0.26 * k);
}
