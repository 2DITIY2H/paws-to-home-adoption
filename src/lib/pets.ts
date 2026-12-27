import buddy from '@/assets/buddy.asset.json';
import snowy from '@/assets/snowy.asset.json';
import milo from '@/assets/milo.asset.json';
import max from '@/assets/max.asset.json';
import luna from '@/assets/luna.asset.json';
import mochi from '@/assets/mochi.asset.json';
export type Pet = { id: string; name: string; type: string; breed: string; age: string; gender: string; city: string; image: string; tags: string[]; available: boolean };
export const initialPets: Pet[] = [
 {id:'buddy',name:'Buddy',type:'Anjing',breed:'Golden Retriever',age:'8 bulan',gender:'Jantan',city:'Jakarta',image:buddy.url,tags:['Ramah','Aktif'],available:true},
 {id:'snowy',name:'Snowy',type:'Kucing',breed:'Persia',age:'1 tahun',gender:'Betina',city:'Bandung',image:snowy.url,tags:['Tenang','Manja'],available:true},
 {id:'milo',name:'Milo',type:'Kucing',breed:'Domestic Shorthair',age:'4 bulan',gender:'Jantan',city:'Jakarta',image:milo.url,tags:['Ceria','Penasaran'],available:true},
 {id:'max',name:'Max',type:'Anjing',breed:'Beagle',age:'2 tahun',gender:'Jantan',city:'Surabaya',image:max.url,tags:['Setia','Aktif'],available:true},
 {id:'luna',name:'Luna',type:'Kucing',breed:'British Shorthair',age:'1 tahun',gender:'Betina',city:'Bandung',image:luna.url,tags:['Lembut','Tenang'],available:true},
 {id:'mochi',name:'Mochi',type:'Kelinci',breed:'Kelinci lokal',age:'6 bulan',gender:'Betina',city:'Yogyakarta',image:mochi.url,tags:['Lembut','Ramah'],available:true},
];
export function filterPets(pets: Pet[], q = '', type = 'Semua', city = 'Semua', gender = 'Semua') {
 return pets.filter(p => (type === 'Semua' || p.type === type) && (city === 'Semua' || p.city === city) && (gender === 'Semua' || p.gender === gender) && `${p.name} ${p.breed} ${p.city}`.toLowerCase().includes(q.toLowerCase()));
}
export type Application = {id: string; petId: string; name: string; status: 'Menunggu'|'Disetujui'|'Ditolak'; date: string};
export function mayApply(pet: Pet, applications: Application[]) { return pet.available && !applications.some(a => a.petId === pet.id && a.status !== 'Ditolak'); }
export function pageHead(title: string, description: string) { return {meta:[{title:`${title} | AdoptMe`},{name:'description',content:description},{property:'og:title',content:`${title} | AdoptMe`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
