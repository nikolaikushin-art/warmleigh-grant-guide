import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { enquirySchema, assessEligibility } from './eligibility';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
export const submitEnquiry = createServerFn({method:'POST'}).inputValidator((input:unknown)=>enquirySchema.parse(input)).handler(async({data})=>{
 const {supabaseAdmin} = await import('@/integrations/supabase/client.server');
 const status=data.property?assessEligibility(data.property).status:'not_assessed';
 const {data:recent,error:countError}=await supabaseAdmin.from('enquiries').select('id',{count:'exact',head:true}).eq('email',data.email).gte('created_at',new Date(Date.now()-3600000).toISOString());
 if(countError) throw new Error('We could not save your enquiry. Please try again or email info@warmleigh.co.uk.');
 const {count}=await supabaseAdmin.from('enquiries').select('id',{count:'exact',head:true}).eq('email',data.email).gte('created_at',new Date(Date.now()-3600000).toISOString());
 if((count??0)>=3) throw new Error('Please wait before sending another enquiry, or email info@warmleigh.co.uk.');
 const {data:row,error}=await supabaseAdmin.from('enquiries').insert({name:data.name,email:data.email,phone:data.phone,postcode:data.postcode,kind:data.kind,message:data.message,consent:data.consent,eligibility_status:status,property_details:data.property?{...data.property,interest:data.interest??''}:{interest:data.interest??''}}).select('id').single();
 if(error || !row) throw new Error('We could not save your enquiry. Please try again or email info@warmleigh.co.uk.');
 return {reference:row.id.slice(0,8).toUpperCase()};
});
export const getCrm = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(!allowed) throw new Error('Staff access has not been authorised for this account.');
 const [enquiries,partners]=await Promise.all([context.supabase.from('enquiries').select('*').order('created_at',{ascending:false}).limit(200),context.supabase.from('partners').select('*').order('name')]);
 if(enquiries.error||partners.error) throw new Error('Records could not be loaded.');
 return {enquiries:enquiries.data??[],partners:partners.data??[],email:String(context.claims['email']??'Staff member')};
});
const updateSchema=z.object({id:z.uuid(),status:z.enum(['new','contacted','assessment','completed','closed']),referral_status:z.enum(['not_referred','pending','referred','completed']),eligibility_status:z.enum(['not_assessed','outside_scope','unlikely','needs_review','potentially_eligible','authority_confirmed']),notes:z.string().max(5000),follow_up:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),partner_id:z.uuid().nullable()});
export const updateEnquiry=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>updateSchema.parse(input)).handler(async({data,context})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); if(!allowed) throw new Error('Not authorised.');
 const {id,...values}=data; const {error}=await context.supabase.from('enquiries').update(values).eq('id',id); if(error) throw new Error('Changes could not be saved.'); return {saved:true};
});
export const addPartner=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>z.object({name:z.string().min(2).max(150),kind:z.string().min(2).max(100),email:z.union([z.email(),z.literal('')]),notes:z.string().max(3000),verification_status:z.enum(['unverified','verified','expired'])}).parse(input)).handler(async({data,context})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(!allowed)throw new Error('Not authorised.');const {error}=await context.supabase.from('partners').insert(data);if(error)throw new Error('Partner could not be saved.');return {saved:true};
});
