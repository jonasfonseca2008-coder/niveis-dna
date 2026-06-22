export interface ChromatinStage {
  id: number;
  title: string;
  nmValue: string;
  diameterNum: number; // in nanometers for calculations
  compactionRatio: string;
  description: string;
  technicalDetails: {
    keyProteins: string[];
    epigeneticNotes: string;
    biologicalState: string;
    compactionFactor: number;
    funFact: string;
  };
  svgId: "dna" | "nucleosome" | "fiber" | "loops" | "condensed" | "chromosome";
}
