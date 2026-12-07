export const origin = 'https://www.apexwindowcleaningatx.com';
export const sharePhoto = {url:origin+'/images/apex-work-truck-share-0094.jpg',width:1600,height:1200,type:'image/jpeg',alt:'Apex’s white exterior-cleaning work truck with window-cleaning and solar-panel signage'};
export const business = { name:'Apex Window Cleaning', phone:'(512) 825-1484', email:'apexwood01@gmail.com' };
export const businessHours = {
 display: 'Daily, 8 AM–8 PM (Central)',
 specification: {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day => `https://schema.org/${day}`),
  opens: '08:00',
  closes: '20:00',
 },
};
export const services = [
 {slug:'window-cleaning',name:'Window cleaning',tag:'A brighter outlook',description:'Window cleaning in Austin and Lake Travis. One-story homes start at $200; two-story homes at $250. Included work and final pricing are confirmed on site.',image:'gallery-3',alt:'Tall architectural windows reflecting a patio',details:'Choose exterior glass, interior glass, or both. Tell us about window height, access, and any visible spotting so your estimate reflects the work you need.',scope:['Interior and exterior glass quoted to your needs','Screens, tracks, and hard-water treatment discussed separately','High or difficult-to-reach windows assessed before scheduling']},
 {slug:'pressure-washing',name:'Pressure washing',tag:'Fresh from the outside in',description:'Pressure washing for driveways, patios, and walkways in Austin, Lake Travis, and Spicewood. Request a quote for your outdoor surfaces.',image:'patio-after',alt:'Stone patio beside a landscaped garden',details:'Looking for power washing in Austin? Tell us which driveways, patios, or walkways need attention. Surface material, condition, size, and access determine the cleaning approach and estimate. Mention delicate stone, existing damage, and stubborn marks so Apex can assess what is suitable before work begins.',scope:['Driveways, patios, and walkways','Surface suitability reviewed before work is agreed','Delicate stone, siding, and painted surfaces need individual assessment']},
 {slug:'solar-panel-cleaning',name:'Solar panel cleaning',tag:'Care for your investment',description:'Clear away surface buildup with cleaning planned around your panels and access.',image:'gallery-5',alt:'Residential rooftop solar panel array',details:'Share your panel count if you know it, roof type, and any access concerns. Cleaning requirements vary by installation and manufacturer.',scope:['Residential panel cleaning by agreed scope','Roof height, pitch, and access reviewed first','No guaranteed energy increase or electrical repairs']},
] as const;
export const faqs: [string,string][] = [
 ['How much does window cleaning cost?','Window cleaning starts at $200 for one-story homes and $250 for two-story homes. Quotes must be completed on site. Brett confirms the included work and final price after visiting your property. Screens, tracks and persistent spots are discussed separately.'],
 ['How do I get a quote?','Free on-site estimates are available. Final pricing is confirmed after a property visit. Share your city, the service you need, and a few details about your property, or call (512) 825-1484 to discuss your estimate.'],
 ['What goes into my quote?','The amount of glass, interior or exterior scope, condition, and access all matter. Your city and a short description are enough to start the conversation. Photos may help clarify the scope later.'],
 ['Can I choose interior or exterior cleaning?','Yes—request interior glass, exterior glass, or both. The estimate should identify the areas to be cleaned before you agree to the work.'],
 ['Are screens, tracks, and hard-water spots included?','Do not assume these are included in a glass-cleaning quote. Mention them in your request so Apex can confirm the treatment, suitability, and any additional cost.'],
 ['How should I prepare my home?','Ask about access before your visit. Let Apex know about locked gates, pets, delicate items near windows, and anything that needs special care. Confirm what should be moved when scheduling.'],
 ['What about high windows or difficult access?','Mention upper floors, steep ground, roof access, and large panes in your request. Apex will need to review access before confirming the job.'],
 ['What happens if the weather changes?','Weather can affect outdoor work. Contact Apex to discuss the conditions and confirm your appointment; scheduling changes are handled directly.'],
 ['How often should my windows be cleaned?','That depends on your surroundings, pollen, sprinkler exposure, and how quickly buildup returns. Tell Apex what you notice between cleanings to discuss a suitable frequency.'],
];

export const pressureWashingFaqs: [string,string][] = [
 ['Which surfaces can I ask about?', 'Request an assessment for driveways, patios and walkways. Name the material and condition, including delicate stone, coatings or existing damage. Suitability is confirmed before work is agreed.'],
 ['Will pressure washing remove every stain?', 'No particular stain-removal outcome is guaranteed. Describe oil, rust, discoloration or persistent marks so Apex can assess them separately from ordinary surface buildup.'],
 ['What is the difference between pressure washing and power washing?', 'Customers often use both terms to describe exterior cleaning. Ask which method is proposed for your surface, including whether heat or a lower-pressure approach is appropriate. Equipment and treatment are confirmed with the estimate.'],
 ['What should I move before the visit?', 'Discuss patio furniture, vehicles, delicate items, nearby planting, pets and access when scheduling. Agree with Apex on what should be moved and who will handle it.'],
 ['Can I request window cleaning at the same time?', 'Yes, include both services in your inquiry. Each scope, preparation and the order of work should be discussed before scheduling; a combined request does not imply a discount.'],
];
export const solarFaqs: [string,string][] = [
 ['What information helps with a solar cleaning estimate?', 'Share your city, panel count if known, roof height and material, and manufacturer care guidance. Use installation documents or observations from the ground; do not climb to gather information.'],
 ['Does cleaning guarantee more electricity?', 'No specific production increase is promised. Cleaning addresses the agreed surface buildup and is separate from system diagnosis, repairs or electrical work.'],
 ['Can every rooftop installation be cleaned?', 'Access and installation requirements need individual assessment. Explain the roof pitch, height and any access concerns before work is confirmed.'],
];

// Starting prices confirmed by the owner through the client on December 6, 2026.
export const windowPricing = {oneStory:200,twoStory:250,note:'Quotes must be completed on site. Brett visits the property to confirm the included work and final price.'};
