
import React from 'react';
import AnimatedBackground from '@/components/AnimatedBackground';
import DomainList from '@/components/DomainList';

const Index = () => {
  const domains = [
    "vpsno.de",
    "premierproperties4you.com",
    "tuvme.xyz",
    "celebrityphotocookies.com",
    "tobeinoc.com",
    "seagaterentals.com",
    "ravens24x7.com",
    "ocsunsetmarina.com",
    "ocgolfgroups.com",
    "mdcoastdispatch.com",
    "fenwickinn.com",
    "xamsports.com",
    "clarionoc.com",
    "cloudwebhostingpro.com",
    "irieradio.com",
    "stereobarn.com",
    "formcrypt.com",
    "housepad.com",
    "valuemls.com",
    "soundexpressiongreetings.com",
    "ecycle-inc.com",
    "tractorcorral.com",
    "sykoticdesigns.com",
    "dilltravel.com",
    "webjobfeedlogs.com",
    "paarrowheads.info",
    "formvalidation.io",
    "sykoticdesigns.us",
    "sshdrone.us",
    "sshdrone.com",
    "sshdr.one",
    "redhat.website",
    "qsomnia.com",
    "lowendsmtp.com",
    "serverinst.com",
    "ellovps.com",
    "avengerserver.com",
    "lowendvpn.com",
    "lowendvds.com",
    "startersoft.io",
    "startersaas.pro",
    "startersaaskit.com",
    "dialtodownload.com",
    "startersaas.xyz",
    "sykotic1.com",
    "myfreetemplate.store",
    "myfreew.site"
  ];

  return (
    <AnimatedBackground>
      <div className="flex flex-col items-center justify-center min-h-screen py-12 animate-fade-in">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-16 text-center animate-float" 
            style={{ textShadow: '0 0 30px rgba(255,255,255,0.8)' }}>
          I WANT TO BELIEVE
        </h1>
        
        <div className="w-full max-w-7xl mx-auto px-4">
          <DomainList domains={domains} />
        </div>
      </div>
    </AnimatedBackground>
  );
};

export default Index;
