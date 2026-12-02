"""Paper keys used across the tools. PDFs live in ../../papers/ (sauropod/papers/, gitignored)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
PAPERS = os.path.join(HERE, '..', '..', 'papers')
P = {
    # origins, groups and body plans
    'pol20':  'rspb.2020.2310.pdf',                                   # Pol et al. 2020, Bagualia, Toarcian turnover
    'man10':  '08085.1.pdf',                                          # Mannion & Upchurch 2010, environments, track gauge
    'dem12':  'DEmic12_Phylogeny.pdf',                                # D'Emic 2012, early titanosauriforms
    'man19':  'zly068.pdf',                                           # Mannion et al. 2019, Tendaguru titanosaurs?
    'mc26':   'zlag073.pdf',                                          # Mannion & Carvalho 2026, Triunfosaurus, somphospondylans
    'por16':  'srep34467.pdf',                                        # Poropat et al. 2016, Savannasaurus, Diamantinasaurus
    'bat16':  'bates2016-commons.pdf',                                # Bates et al. 2016, body plan and centre of mass (CC BY, from Wikimedia Commons)
    'uc24':   'A_brief_review_of_non-avian_dinosaur_biogeography_.pdf',  # Upchurch & Chiarenza 2024, biogeography review
    # ecosystems and diet
    'gill18': 'Gill_et_al-2018-Palaeontology.pdf',                    # Gill et al. 2018, nutritional value of plants
    'win25':  's41559-025-02794-5.pdf',                               # Winkler et al. 2025, dental microwear
    # giant size
    'san13':  'cascade_gigantism.pdf',                                # Sander 2013, evolutionary cascade model
    'car17':  'rspb.2017.1219.pdf',                                   # Carballido et al. 2017, Patagotitan, body mass
    'san11':  'BookChapter17-Sanderetal.-2011-SauropodBoneHistologyandItsImplicationsforSauropodBiology.pdf',  # Sander et al. 2011, histology
    'sil25':  'Palaeontology - 2025 - Silva Junior - Standing giants  a digital biomechanical model for bipedal postures in sauropod.pdf',  # Silva Junior et al. 2025, rearing
    # life: nests, tracks
    'fio12':  'The_geology_and_paleoecology_of_the_newl.pdf',         # Fiorelli et al. 2012, Sanagasta hydrothermal nesting site
    'bla25':  'journal.pone.0319862.pdf',                             # Blakesley et al. 2025, Skye trackways
}
def pdf(key):
    return os.path.join(PAPERS, P[key])
