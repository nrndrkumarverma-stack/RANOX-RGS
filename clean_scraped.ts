import fs from 'fs';

async function fetchPageClean(subpath: string): Promise<string> {
  const url = `https://sites.google.com/view/ranox-rgs/${subpath}`;
  let output = `\n==========================================\nPAGE: ${subpath.toUpperCase()}\nURL: ${url}\n==========================================\n`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
       return output + `\nFailed to fetch. Status: ${res.status}\n`;
    }
    const html = await res.text();

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    output += `Title: ${titleMatch ? titleMatch[1].trim() : "N/A"}\n\n`;

    // Strip scripts and styles
    let cleanHtml = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<svg[\s\S]*?<\/svg>/gi, '');

    // Extract headings
    output += `### HEADINGS:\n`;
    const headingRE = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
    let hMatch;
    const seenH = new Set<string>();
    while ((hMatch = headingRE.exec(cleanHtml)) !== null) {
      const text = hMatch[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const level = hMatch[1];
      if (text && !seenH.has(text) && text.length < 200) {
        output += `${"#".repeat(parseInt(level))} ${text}\n`;
        seenH.add(text);
      }
    }

    // Extract links of importance
    output += `\n### VALUABLE LINKS / BUTTONS:\n`;
    const linkRE = /href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let lMatch;
    const seenLinks = new Set<string>();
    while ((lMatch = linkRE.exec(cleanHtml)) !== null) {
      const link = lMatch[1].trim();
      const text = lMatch[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      // Keep gaming/download files, google drive, youtube, or game store subpages
      if (
        (link.includes("drive.google.com") || 
         link.includes("mediafire") || 
         link.includes("mega.nz") || 
         link.includes("youtube.com") || 
         link.includes("ranox-rgs") ||
         text.toLowerCase().includes("download") ||
         text.toLowerCase().includes("store") ||
         text.toLowerCase().includes("patch") ||
         text.toLowerCase().includes("mod")) && 
         !seenLinks.has(link)
      ) {
        output += `- [${text || "Link"}]: ${link}\n`;
        seenLinks.add(link);
      }
    }

    // Extract paragraphs and regular text blocks
    output += `\n### MAIN CONTENT TEXT:\n`;
    const pRE = /<p[^>]*>([\s\S]*?)<\/p>/gi;
    let pMatch;
    const seenP = new Set<string>();
    while ((pMatch = pRE.exec(cleanHtml)) !== null) {
      const text = pMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (text && text.length > 5 && !seenP.has(text) && !text.includes("var ") && !text.includes("function") && !text.includes("WIZ_")) {
        output += `- ${text}\n`;
        seenP.add(text);
      }
    }

    // Extract list items
    output += `\n### LIST ITEMS:\n`;
    const liRE = /<li[^>]*>([\s\S]*?)<\/li>/gi;
    let liMatch;
    const seenLi = new Set<string>();
    while ((liMatch = liRE.exec(cleanHtml)) !== null) {
      const text = liMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (text && text.length > 2 && !seenLi.has(text) && !text.includes("WIZ_")) {
        output += `  * ${text}\n`;
        seenLi.add(text);
      }
    }

  } catch (err) {
    output += `\nError fetching page: ${err}\n`;
  }
  return output;
}

async function main() {
  const pages = [
    "home",
    "updates",
    "Games-Store",
    "patches-mods",
    "Help",
    "Games-Store/real-cricket-20",
    "Games-Store/indian-bikes-driving-3d"
  ];
  let finalFile = "";
  for (const page of pages) {
    const pageText = await fetchPageClean(page);
    finalFile += pageText;
  }
  fs.writeFileSync("scraped_clean.txt", finalFile);
  console.log("Clean scraping finished! Saved to scraped_clean.txt");
}

main();
