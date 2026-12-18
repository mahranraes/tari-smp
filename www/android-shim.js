/* Di aplikasi Android (Capacitor), unduhan blob tidak otomatis tersimpan.
   Shim ini mengalihkan unduhan ke lembar Bagikan/Simpan Android. Di browser biasa tidak berefek. */
(function(){var C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
var P=C.Plugins||{},FS=P.Filesystem,SH=P.Share;if(!FS||!SH)return;
var orig=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){var a=this;
if(a.download&&/^blob:/.test(a.href)){var name=a.download;
fetch(a.href).then(function(r){return r.blob()}).then(function(b){var rd=new FileReader();
rd.onload=function(){var d=String(rd.result).split(',')[1];
FS.writeFile({path:name,data:d,directory:'CACHE'}).then(function(r){return SH.share({title:name,url:r.uri,dialogTitle:'Simpan atau bagikan '+name})}).catch(function(e){var m=(e&&e.message)||String(e);if(!/cancel/i.test(m))alert('Gagal menyimpan file: '+m)})};
rd.readAsDataURL(b)});return}
return orig.apply(this,arguments)}})();
