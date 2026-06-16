// Mock data for the public homepage. Replace with DB queries later.
// Image URLs are the originals from the Stitch design (Google-hosted).
// NOTE: these Stitch URLs may expire — download them into public/images/ for
// permanence and swap `imageUrl` when ready.

export type HeritageType = "cagar-budaya" | "opk";

export interface HeritageItem {
  slug: string;
  title: string;
  /** Province (Cagar Budaya) or category (OPK) — shown as the small label. */
  label: string;
  type: HeritageType;
  imageUrl: string;
  featured?: boolean;
}

// Order matters: it drives the masonry auto-flow in HeritageGrid.
export const HERITAGE_ITEMS: HeritageItem[] = [
  {
    slug: "borobudur",
    title: "Candi Borobudur",
    label: "Jawa Tengah",
    type: "cagar-budaya",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/AP1WRLv171LViSSAF1yFM3UdQoRsQa843Mi9iYpD0K4bj0LQqVwCJpQfdX-8fhCLEThFogURFTMWQG9ka8b20ghYz-40IBvtMxVzNpk9r0CCqATphsUz7Ch2wMCctUPzyc_QMkY_gRp8FlWw2lJdteXCvAFuBfGDXjK48UCaPrBKVNOJ9Xa3UMDG8qGE-_kSbtHLIt1b5WS9t1h_eS-7fI3WWX8enATE1wMHBJ39wy6x9bHRns68gLmTvlU626f2",
    featured: true,
  },
  {
    slug: "kantor-pos-bersejarah",
    title: "Kantor Pos Bersejarah",
    label: "DKI Jakarta",
    type: "cagar-budaya",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/AP1WRLsAys_kwVT70o2wf28Nt-QOMGjoPLcPUE6RHIrTnk-ivZFvlsOskSruhbv2ZxpCt_rG3ngis73M5pg4MHwTtBRXPcYRx0g8Cd9CPtynXm61ioOjjcJCoc7Ii_sSDfnJAMPiHGkfODyGkiPv3mDHZndjcmLRvOIiz38tgVo78QNBB7wltPLzeRhMGG2G5hw3rHj55HRW96pneBn_CHAGHz6ciACixdcZWqUfjpGvE0ASKnZerc3P4OqjEBXS",
  },
  {
    slug: "songket-tekstil-tradisional",
    title: "Songket & Tekstil Tradisional",
    label: "Sunda / Jawa",
    type: "opk",
    imageUrl:
      "https://lh3.googleusercontent.com/aida/AP1WRLudZ46os-2mMMD6VIRs-S5eNOCGtJIjGIclbdFCP8_8jcBr-eXVrEiLbEnUVWAI5q0qTDZxn-E32gmnW64JAiwsqMaKz-UZHK05rbCorZmxMQehM6BOtmIsKnQ9BOBXpn3ASlK6SAPC-FRMruTcB0GEdfo_84pWDwyygOeKEceDB7ULjltPnG4QsWIIQyXtbTiiPgxBlGGzBKtrimp5eZXEYlC3XYKoZ9__NohvxcRvevpQvqszab2cahz1",
  },
  {
    slug: "benteng-otanaha",
    title: "Benteng Otanaha",
    label: "Gorontalo",
    type: "cagar-budaya",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZvx9VWul_7l24bLqlfBhbV1IDHrEfm1ZQ0kwQ2tKUbAHmoJ4yjPu6SUdfAJDBmBIlkDYDpKbPsmp-KI65y55xPZdgo3e-b1gcV30rF9JyEhFLak69qXECo5DncqsPYqzYOIVx1PF2mi--rNfgZQ3ZYfoI2dy297ugPzbI25tdQHDv1GCxHnbrvDua-agq_Y6yqsya4iL-f4DcTeYHTThTSdGOegPLh-yduBGy9nnlr4fkovL9zexXixZESnQDD7W6t4eziKHpm7gR",
  },
  {
    slug: "musik-gamelan",
    title: "Musik & Gamelan",
    label: "Seni Pertunjukan",
    type: "opk",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAdifGuUI09fuUyDAt3JmZbBQpuEyrEN0QVN4H0k4rtx_7PdsBVzlw92iJALJFl7c_XOAmWJMrWSzBs0IRgVpPyd6CQ3iJDI35B_vqnw1Af5cJAJOHKbF_3VnccI2xjfSEFJ_kzkMb5clFYVR8ZtC9mfZftnJS0UlfbGTu2S5xhf5rpp7ndDPJpBuCvbD5Naov3mzvq7jddWLHswL9owuwGEm4T1vskWVP3AAStwsEkhP84FSG2Gr02QPkmzsNyHydTDe8XpInjrSpp",
  },
];
