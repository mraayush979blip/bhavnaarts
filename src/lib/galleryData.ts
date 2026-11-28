// Gallery photos (demo). Stock images from Wikimedia Commons - replace with Bhavna Arts' own work before launch.
// Each has a small grid version (<id>-sm.webp, 640px) and a large lightbox version (<id>.webp, 1400px).

export type GalleryCategory = { id: string; label: string }

export const galleryCategories: GalleryCategory[] = [
  { id: 'bridal', label: 'Bridal Mehndi' },
  { id: 'arabic', label: 'Arabic Mehndi' },
  { id: 'minimal', label: 'Simple & Minimal' },
  { id: 'feet', label: 'Feet Mehndi' },
  { id: 'fullarm', label: 'Full Arm' },
  { id: 'process', label: 'Behind the Scenes' },
]

export type GalleryItem = {
  id: string
  cat: string
  /** Natural size of the large image, used to reserve space and avoid layout jumps. */
  w: number
  h: number
  credit: string
  source: string
}

export const galleryItems: GalleryItem[] = [
  { id: 'g01', cat: 'bridal', w: 1400, h: 931, credit: 'DADEVAL / CC0', source: 'https://commons.wikimedia.org/wiki/File:Mehndi_tatoo_for_wedding_in_India.jpg' },
  { id: 'g02', cat: 'bridal', w: 1400, h: 933, credit: 'Goutam1962 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_mehndi_(henna)_is_a_central_wedding_tradition_02.jpg' },
  { id: 'g03', cat: 'bridal', w: 1400, h: 2421, credit: 'Manju Thilagavathi / CC0', source: 'https://commons.wikimedia.org/wiki/File:Full_hand_Mehendi_design.jpg' },
  { id: 'g04', cat: 'bridal', w: 1400, h: 930, credit: 'Iramuthusamy / CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_Mehndi.JPG' },
  { id: 'g05', cat: 'bridal', w: 1400, h: 2100, credit: 'Sutha Kamal / CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Mehndi_hands.jpg' },
  { id: 'g06', cat: 'bridal', w: 1400, h: 2100, credit: 'Goutam1962 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_mehndi_(henna)_is_a_central_wedding_tradition_04.jpg' },
  { id: 'g07', cat: 'bridal', w: 1400, h: 2100, credit: 'Goutam1962 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_mehndi_(henna)_is_a_central_wedding_tradition_12.jpg' },
  { id: 'g08', cat: 'bridal', w: 1400, h: 1867, credit: 'Kishan.b.baraiya / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Henna_Adorned_Hands.jpg' },
  { id: 'g09', cat: 'bridal', w: 1400, h: 933, credit: 'Saijagata / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_Mehndi_Designs.JPG' },
  { id: 'g10', cat: 'bridal', w: 1400, h: 969, credit: 'AKS.9955 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mehndi_front.JPG' },
  { id: 'g11', cat: 'bridal', w: 1400, h: 2100, credit: 'Goutam1962 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_mehndi_(henna)_is_a_central_wedding_tradition_10.jpg' },
  { id: 'g12', cat: 'bridal', w: 1400, h: 2100, credit: 'Goutam1962 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_mehndi_(henna)_is_a_central_wedding_tradition_13.jpg' },
  { id: 'g13', cat: 'arabic', w: 1400, h: 1051, credit: 'Msansari4011 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mehndi_decoration_on_back_side_of_hands.jpg' },
  { id: 'g14', cat: 'arabic', w: 1400, h: 1047, credit: 'Obusaranya sekar / CC0', source: 'https://commons.wikimedia.org/wiki/File:Mehndi_design_photography.jpg' },
  { id: 'g15', cat: 'arabic', w: 1400, h: 1871, credit: 'Manju Thilagavathi / CC0', source: 'https://commons.wikimedia.org/wiki/File:Simple_mehendi_design.jpg' },
  { id: 'g16', cat: 'arabic', w: 1400, h: 2127, credit: 'Manju Thilagavathi / CC0', source: 'https://commons.wikimedia.org/wiki/File:Mehendi_design.jpg' },
  { id: 'g17', cat: 'arabic', w: 1400, h: 933, credit: 'Daniel Msirikale / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_Details.jpg' },
  { id: 'g18', cat: 'minimal', w: 1400, h: 2100, credit: 'Antony Trivet / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:MEHNDI-93.jpg' },
  { id: 'g19', cat: 'minimal', w: 1400, h: 2100, credit: 'Jonny / CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Girl_hand_with_mehendi_design,Chitwan,_Nepal_(33046791480).jpg' },
  { id: 'g20', cat: 'minimal', w: 1204, h: 1600, credit: 'Sumaiya fathina / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Arabic_design.jpg' },
  { id: 'g21', cat: 'minimal', w: 1204, h: 1600, credit: 'Sumaiya fathina / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Backhand_design.jpg' },
  { id: 'g22', cat: 'minimal', w: 1400, h: 933, credit: 'Antony Trivet / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:MEHNDI-94.jpg' },
  { id: 'g23', cat: 'minimal', w: 1400, h: 2097, credit: 'AmanAgrahari01 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Indian_Mehndi_Culture_(1)_05.jpg' },
  { id: 'g24', cat: 'feet', w: 1400, h: 1082, credit: 'Daniel Msirikale / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_feet.jpg' },
  { id: 'g25', cat: 'feet', w: 1400, h: 2100, credit: 'Daniel Msirikale / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_Tatts.jpg' },
  { id: 'g26', cat: 'fullarm', w: 1400, h: 933, credit: 'Phadke09 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Art_of_Mehendi.jpg' },
  { id: 'g27', cat: 'fullarm', w: 1400, h: 933, credit: 'Goutam1962 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_mehndi_(henna)_is_a_central_wedding_tradition_15.jpg' },
  { id: 'g28', cat: 'fullarm', w: 1400, h: 1050, credit: 'Thamizhpparithi Maari / CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Henna_application_in_hand.jpg' },
  { id: 'g29', cat: 'fullarm', w: 1400, h: 1866, credit: 'Manju Thilagavathi / CC0', source: 'https://commons.wikimedia.org/wiki/File:Front_and_back_hand_mehendi_design.jpg' },
  { id: 'g30', cat: 'process', w: 1400, h: 933, credit: 'Goutam1962 / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Bridal_mehndi_(henna)_is_a_central_wedding_tradition_08.jpg' },
  { id: 'g31', cat: 'process', w: 1400, h: 933, credit: 'Sutha Kamal / CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Henna_application.jpg' },
  { id: 'g32', cat: 'process', w: 1400, h: 2100, credit: 'TAPAS KUMAR HALDER / CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mehndi_designs_hand.jpg' },
]

export const gallerySrc = (id: string, size: 'sm' | 'lg' = 'sm') =>
  size === 'sm' ? `/images/gallery/${id}-sm.webp` : `/images/gallery/${id}.webp`
