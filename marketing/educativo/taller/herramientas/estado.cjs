// Estado de unos Reels en Instagram: node estado.cjs <id> …   → ¿se puede promocionar?, ¿está en la cuadrícula?, ¿tiene vídeo accesible?, y todas las métricas que dé
const G='https://graph.facebook.com/v23.0',q=async u=>{const r=await fetch(u);return r.json();};
(async()=>{for(const id of process.argv.slice(2)){console.log('##',id);
 for(const f of ['shortcode,timestamp,media_type,is_shared_to_feed,is_comment_enabled,comments_count,like_count,thumbnail_url,media_url','boost_eligibility_info{eligible_to_boost,boost_ineligible_reason}','copyright_check_information{status}','legacy_instagram_media_id,owner,alt_text']){const j=await q(`${G}/${id}?fields=${f}`);console.log('  ',f.split('{')[0].slice(0,40),'→',JSON.stringify(j.error?{error:j.error.message.slice(0,160)}:j,(k,v)=>typeof v==='string'&&v.startsWith('http')?'(sí)':v));}
 for(const m of ['total_interactions','ig_reels_video_view_total_time','reposts','facebook_views','crossposted_views','profile_visits','follows']){const j=await q(`${G}/${id}/insights?metric=${m}`);console.log('  ',m,'→',j.error?'—':JSON.stringify(j.data?.[0]?.values?.[0]?.value??j.data?.[0]?.total_value));}
}})();
