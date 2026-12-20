const lines = [
'US LLC Compliance Checklist','Tax year 2026. Checked 20 December 2026.','BuduTech Services Limited, RC 9626592. blog.budutech.app','WhatsApp +234 902 759 1229. General information only. Not tax or legal advice.','',
'[ ] Confirm classification: one owner or two or more, any election.',
'[ ] Federal: foreign single owner Form 5472 + pro forma 1120 due 15 Apr 2027.',
'[ ] Multi-member partnership Form 1065 + K-1 due 15 Mar 2027.',
'[ ] State duty checked: report, tax or statement for formation state.',
'[ ] Registered agent current: name, address, renewal, email forwarding.',
'[ ] Records: formation, EIN, operating agreement, bank/Stripe, invoices.',
'[ ] Owner transfers listed with dates and amounts.',
'[ ] Sales tax nexus reviewed by customer state and product type.',
'[ ] Prior years listed: filed, not filed or unknown.',
'[ ] Extension decision before deadline, Form 7004 if appropriate.',
'[ ] Qualified CPA or tax professional involved where required.',
'[ ] BuduTech is not a CPA firm. Price is Custom quote after check.',
'[ ] Proof kept: copy, fax/mailing proof, state receipt, payment proof.',
'[ ] Next year calendar set: federal, state, agent, sales tax dates.','',
'Get a compliance check: send LLC state, formation month/year, owner count,',
'EIN status, 2026 activity and prior filings. Do not send passwords.'];
function esc(s:string){return s.replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
export function GET(){
  const text = lines.map((l,i)=>`BT /F1 ${i===0?22:12} Tf 56 ${760-i*30} Td (${esc(l)}) Tj ET`).join('\n');
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',`<< /Length ${text.length} >>\nstream\n${text}\nendstream`,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
  let pdf='%PDF-1.4\n'; const offsets:number[]=[];
  objs.forEach((o,i)=>{offsets.push(pdf.length); pdf+=`${i+1} 0 obj\n${o}\nendobj\n`;});
  const xref=pdf.length; pdf+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+offsets.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Response(pdf,{headers:{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="us-llc-compliance-checklist.pdf"'}});
}
