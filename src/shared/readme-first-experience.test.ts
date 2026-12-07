import {expect,it} from "vitest";
import zh from "../../README.md?raw";
import en from "../../README.en.md?raw";
import zhPrinciples from "../../PRODUCT_PRINCIPLES.md?raw";
import enPrinciples from "../../docs/en/PRODUCT_PRINCIPLES.md?raw";
import {version} from "../../package.json";

it("introduces local-first docs, interactive pages, and original quote traceability",()=>{
 const zhIntro = zh.split("## 安装到")[0], enIntro = en.split("## Install on")[0];
 expect(enIntro).toContain('href="README.md">简体中文</a>');
 expect(zhIntro).toContain('href="README.en.md">English</a>');
 expect(zhIntro).toMatch(/本地优先/u);
 expect(enIntro).toMatch(/local-first/iu);
 expect(zhIntro).toMatch(/原话/u);
 expect(zhIntro).toMatch(/Markdown/u);
 expect(zhIntro).toMatch(/离线交互网页/u);
 expect(enIntro).toMatch(/original/iu);
 expect(enIntro).toMatch(/Markdown/iu);
 expect(enIntro).toMatch(/offline interactive/iu);
 for(const text of [zh,en]){
  expect(text).toContain("docs/images/workbench-preview.png");
  expect(text).toContain("https://linux.do");
 }
});
it("links directly to the current preview ZIP and explains loading it in both browsers",()=>{
 const download=`https://github.com/CNZHM666/SpecLeaf/releases/download/v${version}/SpecLeaf-extension-v${version}.zip`;
 for(const [text,heading,load,manualHeading] of [
  [zh,"## 安装到","加载已解压的扩展程序","### 手动安装"],
  [en,"## Install on","Load unpacked","### Manual Install"],
 ]){
  const install=text.slice(text.indexOf(heading)).split("\n## ")[0];
  const manual=install.slice(install.indexOf(manualHeading));
  expect(text.split("</p>").slice(0,6).join("</p>")).toContain(download);
  expect(install).toContain(download);
  expect(install).toContain("chrome://extensions");
  expect(install).toContain("edge://extensions");
  expect(install).toContain(load);
  expect(install).toContain("manifest.json");
  expect(manual.match(/^\d\. /gmu)).toHaveLength(3);
 }
});
it("keeps platform coverage and capture boundaries in both versions of the product principles",()=>{
 for(const text of [zhPrinciples,enPrinciples]){
  for(const platform of ["ChatGPT","Claude","Gemini","Google Takeout JSON","DeepSeek","Kimi","Qwen"])expect(text).toContain(platform);
 }
 expect(zhPrinciples).toMatch(/浏览器授予(?:对应)?网站权限后[^。\n]*默认(?:自动运行|启用)/u);
 expect(enPrinciples).toMatch(/run automatically after browser website permission/iu);
 expect(zhPrinciples).toMatch(/仅保存当前已加载的消息[^。\n]*(?:不保证完整历史|更早的历史可能尚未加载)/u);
 expect(enPrinciples).toMatch(/saves currently loaded messages, not guaranteed full history/iu);
});
