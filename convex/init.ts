import { mutation } from "./_generated/server";

export const initIndicators = mutation({
    args: {},
    handler: async (ctx) => {
        const existing = await ctx.db.query("indicators").first();
        if (existing) {
            return "Already initialized";
        }

        const initialData = [
            // ASAH (Intelektual & Bahasa)
            {
                pillar: "ASAH" as const,
                subCategory: "Linguistik",
                name: "Merespon instruksi",
                description: "Kemampuan merespon instruksi sederhana",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 1,
            },
            {
                pillar: "ASAH" as const,
                subCategory: "Linguistik",
                name: "Menambah kosakata",
                description: "Mampu mengucapkan kata baru atau meniru suara",
                ageGroups: ["1-2", "2-4"] as ("1-2" | "2-4" | "4-6")[],
                order: 2,
            },
            {
                pillar: "ASAH" as const,
                subCategory: "Linguistik",
                name: "Bercerita",
                description: "Mampu merangkai kalimat untuk bercerita",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 3,
            },
            {
                pillar: "ASAH" as const,
                subCategory: "Logika",
                name: "Mengenal angka",
                description: "Kemampuan membilang dan mengenal angka 1-10",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 4,
            },
            {
                pillar: "ASAH" as const,
                subCategory: "Logika",
                name: "Mengenal warna/bentuk",
                description: "Mampu membedakan warna dan bentuk dasar",
                ageGroups: ["1-2", "2-4"] as ("1-2" | "2-4" | "4-6")[],
                order: 5,
            },
            {
                pillar: "ASAH" as const,
                subCategory: "Logika",
                name: "Memecahkan puzzle",
                description: "Mampu menyusun puzzle sederhana",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 6,
            },
            {
                pillar: "ASAH" as const,
                subCategory: "Fokus",
                name: "Durasi konsentrasi",
                description: "Mampu fokus pada satu aktivitas selama 10-15 menit",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 7,
            },
            {
                pillar: "ASAH" as const,
                subCategory: "Curiosity",
                name: "Eksplorasi",
                description: "Keaktifan bertanya dan mengeksplorasi hal baru",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 8,
            },

            // ASIH (Sosial & Emosional)
            {
                pillar: "ASIH" as const,
                subCategory: "Self-Regulation",
                name: "Mengelola emosi",
                description: "Kemampuan tenang setelah menangis",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 9,
            },
            {
                pillar: "ASIH" as const,
                subCategory: "Social Interaction",
                name: "Berbagi mainan",
                description: "Kemauan berbagi mainan dengan teman",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 10,
            },
            {
                pillar: "ASIH" as const,
                subCategory: "Social Interaction",
                name: "Budaya mengantre",
                description: "Mampu menunggu giliran dengan sabar",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 11,
            },
            {
                pillar: "ASIH" as const,
                subCategory: "Confidence",
                name: "Keberanian tampil",
                description: "Mencoba tantangan baru atau tampil di depan",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 12,
            },
            {
                pillar: "ASIH" as const,
                subCategory: "Empati",
                name: "Kepedulian",
                description: "Kepedulian terhadap teman yang sedang sedih",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 13,
            },

            // ASUH (Kesehatan & Nutrisi)
            {
                pillar: "ASUH" as const,
                subCategory: "Nutrisi",
                name: "Nafsu makan",
                description: "Nafsu makan dan kemauan mencoba menu baru",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 14,
            },
            {
                pillar: "ASUH" as const,
                subCategory: "Personal Hygiene",
                name: "Cuci tangan",
                description: "Kebiasaan cuci tangan sebelum makan",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 15,
            },
            {
                pillar: "ASUH" as const,
                subCategory: "Personal Hygiene",
                name: "Toilet training",
                description: "Keberhasilan memberikan tanda saat ingin ke toilet",
                ageGroups: ["1-2", "2-4"] as ("1-2" | "2-4" | "4-6")[],
                order: 16,
            },
            {
                pillar: "ASUH" as const,
                subCategory: "Sleep Quality",
                name: "Tidur siang",
                description: "Durasi dan ketenangan saat tidur siang",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 17,
            },

            // TEMPA (Fisik & Karakter)
            {
                pillar: "TEMPA" as const,
                subCategory: "Motorik Halus",
                name: "Meronce/menggunting",
                description: "Keterampilan tangan seperti memegang krayon atau meronce",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 18,
            },
            {
                pillar: "TEMPA" as const,
                subCategory: "Motorik Kasar",
                name: "Keseimbangan",
                description: "Keseimbangan fisik seperti melompat, memanjat, berlari",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 19,
            },
            {
                pillar: "TEMPA" as const,
                subCategory: "Resilience",
                name: "Ketangguhan",
                description: "Kemauan mencoba lagi setelah gagal",
                ageGroups: ["2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 20,
            },
            {
                pillar: "TEMPA" as const,
                subCategory: "Disiplin",
                name: "Merapikan mainan",
                description: "Kedisiplinan merapikan mainan setelah digunakan",
                ageGroups: ["1-2", "2-4", "4-6"] as ("1-2" | "2-4" | "4-6")[],
                order: 21,
            },
        ];

        for (const ind of initialData) {
            await ctx.db.insert("indicators", ind);
        }

        return "Initialized " + initialData.length + " indicators";
    },
});
