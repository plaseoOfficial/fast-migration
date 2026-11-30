import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/layouts/LegalPageLayout";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Fast Systemmöbel",
  description:
    "Datenschutzerklärung von Fast Systemmöbel, Inh. Johann Fast, Espelkamp – Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO.",
  alternates: { canonical: "/datenschutz/" },
  robots: { index: true, follow: true },
  openGraph: {
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fast Systemmöbel – Möbel nach Maß aus dem Meisterbetrieb in Espelkamp",
      },
    ],
    title: "Datenschutzerklärung | Fast Systemmöbel",
    description: "Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO.",
    locale: "de_DE",
    type: "website",
    siteName: "Fast Systemmöbel",
  },
};

export default function DatenschutzPage() {
  return (
    <LegalPageLayout title="Datenschutzerklärung">
      <h2>1. Datenschutz auf einen Blick</h2>

      <h3>Allgemeine Hinweise</h3>
      <p>
        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
        personenbezogenen Daten passiert, wenn Sie <Link href="/">diese Website</Link> besuchen. Personenbezogene Daten
        sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche
        Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten
        Datenschutzerklärung.
      </p>

      <h3>Datenerfassung auf dieser Website</h3>

      <h4>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h4>
      <p>
        Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen
        Kontaktdaten können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle“ in dieser
        Datenschutzerklärung entnehmen.
      </p>

      <h4>Wie erfassen wir Ihre Daten?</h4>
      <p>
        Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es
        sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
      </p>
      <p>
        Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch
        unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser,
        Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt
        automatisch, sobald Sie diese Website betreten.
      </p>

      <h4>Wofür nutzen wir Ihre Daten?</h4>
      <p>
        Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu
        gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
      </p>

      <h4>Welche Rechte haben Sie bezüglich Ihrer Daten?</h4>
      <p>
        Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck
        Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die
        Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur
        Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft
        widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der
        Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein
        Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
      </p>
      <p>
        Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns
        wenden.
      </p>

      <h3>Analyse-Tools und Tools von Drittanbietern</h3>
      <p>
        Beim Besuch dieser Website kann Ihr Surf-Verhalten statistisch ausgewertet werden. Das
        geschieht vor allem mit Cookies und mit Analyseprogrammen. Wir setzen hierfür Matomo
        (selbst gehostet), PostHog sowie Google Analytics ein. Diese Analyse erfolgt nur mit Ihrer
        Einwilligung.
      </p>
      <p>
        Detaillierte Informationen zu diesen Analyseprogrammen finden Sie in der folgenden
        Datenschutzerklärung.
      </p>

      <h2>2. Hosting</h2>
      <p>Wir hosten die Inhalte unserer Website bei folgendem Anbieter:</p>

      <h3>Vercel</h3>
      <p>
        Anbieter ist die Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA (nachfolgend
        „Vercel“). Wenn Sie unsere Website besuchen, erfasst Vercel verschiedene Logfiles inklusive
        Ihrer IP-Adresse. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden
        auf den Servern von Vercel verarbeitet. Details entnehmen Sie der Datenschutzerklärung von
        Vercel:{" "}
        <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">
          https://vercel.com/legal/privacy-policy
        </a>
        .
      </p>
      <p>
        Die Verwendung von Vercel erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben
        ein berechtigtes Interesse an einer möglichst zuverlässigen und sicheren Darstellung unserer
        Website. Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung
        ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TTDSG, soweit
        die Einwilligung die Speicherung von Cookies oder den Zugriff auf Informationen im Endgerät
        des Nutzers (z. B. Device-Fingerprinting) im Sinne des TTDSG umfasst. Die Einwilligung ist
        jederzeit widerrufbar.
      </p>
      <p>
        Die Datenübertragung in die USA wird auf die Standardvertragsklauseln der EU-Kommission
        sowie – soweit anwendbar – auf die Zertifizierung des Anbieters unter dem EU-U.S. Data
        Privacy Framework gestützt.
      </p>

      <h4>Auftragsverarbeitung</h4>
      <p>
        Wir haben einen Vertrag über Auftragsverarbeitung (AVV) mit dem oben genannten Anbieter
        geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich vorgeschriebenen Vertrag,
        der gewährleistet, dass dieser die personenbezogenen Daten unserer Websitebesucher nur nach
        unseren Weisungen und unter Einhaltung der DSGVO verarbeitet.
      </p>

      <h2>3. Allgemeine Hinweise und Pflichtinformationen</h2>

      <h3>Datenschutz</h3>
      <p>
        Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir
        behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen
        Datenschutzvorschriften sowie dieser Datenschutzerklärung.
      </p>
      <p>
        Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben.
        Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können.
        Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie
        nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
      </p>
      <p>
        Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation
        per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem
        Zugriff durch Dritte ist nicht möglich.
      </p>

      <h3>Hinweis zur verantwortlichen Stelle</h3>
      <p>Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:</p>
      <address>
        Fast Systemmöbel
        <br />
        Inh. Johann Fast
        <br />
        Alte Waldstraße 32
        <br />
        32339 Espelkamp
        <br />
        Tel: 05771 9138312
        <br />
        E-Mail: anfrage@fast-systemmoebel.de
      </address>
      <p>
        Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder
        gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen
        Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
      </p>

      <h3>Speicherdauer</h3>
      <p>
        Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt
        wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die
        Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder
        eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir
        keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen
        Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten
        Fall erfolgt die Löschung nach Fortfall dieser Gründe.
      </p>

      <h3>Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website</h3>
      <p>
        Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre
        personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2
        lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden.
        Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in
        Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a
        DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in
        Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die
        Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TTDSG. Die Einwilligung ist
        jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung
        vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des
        Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur
        Erfüllung einer rechtlichen Verpflichtung erforderlich sind auf Grundlage von Art. 6 Abs. 1
        lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten
        Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall
        einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung
        informiert.
      </p>

      <h3>Hinweis zur Datenweitergabe in die USA und sonstige Drittstaaten</h3>
      <p>
        Wir verwenden unter anderem Tools von Unternehmen mit Sitz in den USA oder sonstigen
        datenschutzrechtlich nicht sicheren Drittstaaten (z. B. Vercel, Google und Resend). Wenn
        diese Tools aktiv sind, können Ihre personenbezogene Daten in diese Drittstaaten übertragen
        und dort verarbeitet werden. Wir weisen darauf hin, dass in diesen Ländern kein mit der EU
        vergleichbares Datenschutzniveau garantiert werden kann. Beispielsweise sind US-Unternehmen
        dazu verpflichtet, personenbezogene Daten an Sicherheitsbehörden herauszugeben, ohne dass
        Sie als Betroffener hiergegen gerichtlich vorgehen könnten. Es kann daher nicht
        ausgeschlossen werden, dass US-Behörden (z. B. Geheimdienste) Ihre auf US-Servern
        befindlichen Daten zu Überwachungszwecken verarbeiten, auswerten und dauerhaft speichern.
        Wir haben auf diese Verarbeitungstätigkeiten keinen Einfluss.
      </p>

      <h3>Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
      <p>
        Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich.
        Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der
        bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
      </p>

      <h3>
        Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung
        (Art. 21 DSGVO)
      </h3>
      <p>
        WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT,
        HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN,
        GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN; DIES GILT AUCH
        FÜR EIN AUF DIESE BESTIMMUNGEN GESTÜTZTES PROFILING. DIE JEWEILIGE RECHTSGRUNDLAGE, AUF
        DENEN EINE VERARBEITUNG BERUHT, ENTNEHMEN SIE DIESER DATENSCHUTZERKLÄRUNG. WENN SIE
        WIDERSPRUCH EINLEGEN, WERDEN WIR IHRE BETROFFENEN PERSONENBEZOGENEN DATEN NICHT MEHR
        VERARBEITEN, ES SEI DENN, WIR KÖNNEN ZWINGENDE SCHUTZWÜRDIGE GRÜNDE FÜR DIE VERARBEITUNG
        NACHWEISEN, DIE IHRE INTERESSEN, RECHTE UND FREIHEITEN ÜBERWIEGEN ODER DIE VERARBEITUNG
        DIENT DER GELTENDMACHUNG, AUSÜBUNG ODER VERTEIDIGUNG VON RECHTSANSPRÜCHEN (WIDERSPRUCH NACH
        ART. 21 ABS. 1 DSGVO).
      </p>
      <p>
        WERDEN IHRE PERSONENBEZOGENEN DATEN VERARBEITET, UM DIREKTWERBUNG ZU BETREIBEN, SO HABEN SIE
        DAS RECHT, JEDERZEIT WIDERSPRUCH GEGEN DIE VERARBEITUNG SIE BETREFFENDER PERSONENBEZOGENER
        DATEN ZUM ZWECKE DERARTIGER WERBUNG EINZULEGEN; DIES GILT AUCH FÜR DAS PROFILING, SOWEIT ES
        MIT SOLCHER DIREKTWERBUNG IN VERBINDUNG STEHT. WENN SIE WIDERSPRECHEN, WERDEN IHRE
        PERSONENBEZOGENEN DATEN ANSCHLIESSEND NICHT MEHR ZUM ZWECKE DER DIREKTWERBUNG VERWENDET
        (WIDERSPRUCH NACH ART. 21 ABS. 2 DSGVO).
      </p>

      <h3>Beschwerderecht bei der zuständigen Aufsichtsbehörde</h3>
      <p>
        Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer
        Aufsichtsbehörde, insbesondere in dem Mitgliedstaat ihres gewöhnlichen Aufenthalts, ihres
        Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes zu. Das Beschwerderecht besteht
        unbeschadet anderweitiger verwaltungsrechtlicher oder gerichtlicher Rechtsbehelfe.
      </p>

      <h3>Recht auf Datenübertragbarkeit</h3>
      <p>
        Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung
        eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen,
        maschinenlesbaren Format aushändigen zu lassen. Sofern Sie die direkte Übertragung der
        Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch
        machbar ist.
      </p>

      <h3>SSL- bzw. TLS-Verschlüsselung</h3>
      <p>
        Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher
        Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber
        senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie
        daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem
        Schloss-Symbol in Ihrer Browserzeile.
      </p>
      <p>
        Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns
        übermitteln, nicht von Dritten mitgelesen werden.
      </p>

      <h3>Auskunft, Löschung und Berichtigung</h3>
      <p>
        Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf
        unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und
        Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder
        Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten
        können Sie sich jederzeit an uns wenden.
      </p>

      <h3>Recht auf Einschränkung der Verarbeitung</h3>
      <p>
        Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu
        verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf Einschränkung der
        Verarbeitung besteht in folgenden Fällen:
      </p>
      <ul>
        <li>
          Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten bestreiten,
          benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer der Prüfung haben
          Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu
          verlangen.
        </li>
        <li>
          Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah/geschieht, können
          Sie statt der Löschung die Einschränkung der Datenverarbeitung verlangen.
        </li>
        <li>
          Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur Ausübung,
          Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben Sie das Recht,
          statt der Löschung die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu
          verlangen.
        </li>
        <li>
          Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine Abwägung
          zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch nicht feststeht,
          wessen Interessen überwiegen, haben Sie das Recht, die Einschränkung der Verarbeitung
          Ihrer personenbezogenen Daten zu verlangen.
        </li>
      </ul>
      <p>
        Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten eingeschränkt haben, dürfen diese
        Daten – von ihrer Speicherung abgesehen – nur mit Ihrer Einwilligung oder zur
        Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder zum Schutz der Rechte
        einer anderen natürlichen oder juristischen Person oder aus Gründen eines wichtigen
        öffentlichen Interesses der Europäischen Union oder eines Mitgliedstaats verarbeitet werden.
      </p>

      <h3>Widerspruch gegen Werbe-E-Mails</h3>
      <p>
        Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur
        Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird
        hiermit widersprochen. Die Betreiber der Seiten behalten sich ausdrücklich rechtliche
        Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa durch
        Spam-E-Mails, vor.
      </p>

      <h2>4. Datenerfassung auf dieser Website</h2>

      <h3>Cookies</h3>
      <p>
        Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Textdateien und
        richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die
        Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem
        Endgerät gespeichert. Session-Cookies werden nach Ende Ihres Besuchs automatisch gelöscht.
        Permanente Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese selbst löschen oder
        eine automatische Löschung durch Ihren Webbrowser erfolgt.
      </p>
      <p>
        Teilweise können auch Cookies von Drittunternehmen auf Ihrem Endgerät gespeichert werden,
        wenn Sie unsere Seite betreten (Third-Party-Cookies). Diese ermöglichen uns oder Ihnen die
        Nutzung bestimmter Dienstleistungen des Drittunternehmens (z. B. Cookies zur Abwicklung von
        Zahlungsdienstleistungen).
      </p>
      <p>
        Cookies haben verschiedene Funktionen. Zahlreiche Cookies sind technisch notwendig, da
        bestimmte Websitefunktionen ohne diese nicht funktionieren würden (z. B. die
        Warenkorbfunktion oder die Anzeige von Videos). Andere Cookies dienen dazu, das
        Nutzerverhalten auszuwerten oder Werbung anzuzeigen.
      </p>
      <p>
        Cookies, die zur Durchführung des elektronischen Kommunikationsvorgangs, zur Bereitstellung
        bestimmter, von Ihnen erwünschter Funktionen (z. B. für die Warenkorbfunktion) oder zur
        Optimierung der Website (z. B. Cookies zur Messung des Webpublikums) erforderlich sind
        (notwendige Cookies), werden auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO gespeichert,
        sofern keine andere Rechtsgrundlage angegeben wird. Der Websitebetreiber hat ein
        berechtigtes Interesse an der Speicherung von notwendigen Cookies zur technisch
        fehlerfreien und optimierten Bereitstellung seiner Dienste. Sofern eine Einwilligung zur
        Speicherung von Cookies und vergleichbaren Wiedererkennungstechnologien abgefragt wurde,
        erfolgt die Verarbeitung ausschließlich auf Grundlage dieser Einwilligung (Art. 6 Abs. 1
        lit. a DSGVO und § 25 Abs. 1 TTDSG); die Einwilligung ist jederzeit widerrufbar.
      </p>
      <p>
        Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert
        werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle
        oder generell ausschließen sowie das automatische Löschen der Cookies beim Schließen des
        Browsers aktivieren. Bei der Deaktivierung von Cookies kann die Funktionalität dieser
        Website eingeschränkt sein.
      </p>
      <p>
        Welche Cookies und Dienste auf dieser Website eingesetzt werden, können Sie dieser
        Datenschutzerklärung entnehmen.
      </p>

      <h3>Einwilligung mit Cookiebot</h3>
      <p>
        Unsere Website nutzt die Consent-Technologie von Cookiebot, um Ihre Einwilligung zur
        Speicherung bestimmter Cookies auf Ihrem Endgerät oder zum Einsatz bestimmter Technologien
        einzuholen und diese datenschutzkonform zu dokumentieren. Anbieter dieser Technologie ist
        die Cybot A/S, Havnegade 39, 1058 Kopenhagen, Dänemark (nachfolgend „Cookiebot“).
      </p>
      <p>
        Wenn Sie unsere Website betreten, wird eine Verbindung zu den Servern von Cookiebot
        hergestellt, um Ihre Einwilligungen und sonstige Erklärungen zur Cookie-Nutzung einzuholen.
        Anschließend speichert Cookiebot ein Cookie in Ihrem Browser, um die erteilten
        Einwilligungen bzw. deren Widerruf zuordnen zu können. Die so erfassten Daten werden
        gespeichert, bis Sie uns zur Löschung auffordern, das Cookiebot-Cookie selbst löschen oder
        der Zweck für die Datenspeicherung entfällt. Zwingende gesetzliche Aufbewahrungsfristen
        bleiben unberührt.
      </p>
      <p>
        Der Einsatz von Cookiebot erfolgt, um die gesetzlich vorgeschriebenen Einwilligungen für den
        Einsatz von Cookies einzuholen. Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. c DSGVO.
      </p>

      <h3>Server-Log-Dateien</h3>
      <p>
        Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten
        Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:
      </p>
      <ul>
        <li>Browsertyp und Browserversion</li>
        <li>verwendetes Betriebssystem</li>
        <li>Referrer URL</li>
        <li>Hostname des zugreifenden Rechners</li>
        <li>Uhrzeit der Serveranfrage</li>
        <li>IP-Adresse</li>
      </ul>
      <p>Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.</p>
      <p>
        Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der
        Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien Darstellung
        und der Optimierung seiner Website – hierzu müssen die Server-Log-Files erfasst werden.
      </p>

      <h3>Kontaktformular</h3>
      <p>
        Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
        Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der
        Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir
        nicht ohne Ihre Einwilligung weiter.
      </p>
      <p>
        Der technische Versand der über das Formular eingegebenen Daten erfolgt über den Dienst
        Resend. Anbieter ist die Resend, Inc., 2261 Market Street #5039, San Francisco, CA 94114,
        USA (nachfolgend „Resend“). Resend verarbeitet die von Ihnen übermittelten Daten (Name,
        E-Mail-Adresse, Telefonnummer, Nachricht) ausschließlich, um Ihre Anfrage als E-Mail an uns
        zuzustellen. Die hiermit verbundene Datenübertragung in die USA wird auf die
        Standardvertragsklauseln der EU-Kommission gestützt; mit Resend haben wir einen Vertrag über
        Auftragsverarbeitung (AVV) geschlossen.
      </p>
      <p>
        Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern
        Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung
        vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung
        auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten
        Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a
        DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar.
      </p>
      <p>
        Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie uns zur
        Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die
        Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihrer Anfrage). Zwingende
        gesetzliche Bestimmungen – insbesondere Aufbewahrungsfristen – bleiben unberührt.
      </p>

      <h3>Anfrage per E-Mail, Telefon oder Telefax</h3>
      <p>
        Wenn Sie uns per E-Mail, Telefon oder Telefax kontaktieren, wird Ihre Anfrage inklusive
        aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der
        Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht
        ohne Ihre Einwilligung weiter.
      </p>
      <p>
        Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern
        Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung
        vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung
        auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten
        Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a
        DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar.
      </p>
      <p>
        Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis Sie uns
        zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die
        Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihres Anliegens).
        Zwingende gesetzliche Bestimmungen – insbesondere gesetzliche Aufbewahrungsfristen – bleiben
        unberührt.
      </p>

      <h2>5. Analyse-Tools und Werbung</h2>

      <h3>Matomo</h3>
      <p>
        Diese Website benutzt den Open-Source-Webanalysedienst Matomo. Matomo wird ausschließlich
        auf unseren eigenen Servern gehostet; eine Weitergabe der Analysedaten an Dritte oder eine
        Übermittlung in Drittstaaten findet nicht statt.
      </p>
      <p>
        Matomo verwendet Technologien, die die seitenübergreifende Wiedererkennung des Nutzers zur
        Analyse des Nutzerverhaltens ermöglichen (z. B. Cookies). Die durch Matomo erfassten
        Informationen über die Benutzung dieser Website werden ausschließlich auf unseren Servern
        gespeichert. Ihre IP-Adresse wird vor der Speicherung anonymisiert.
      </p>
      <p>
        Mithilfe von Matomo sind wir in der Lage, Daten über die Nutzung unserer Website durch die
        Websitebesucher zu erfassen und zu analysieren. Hierdurch können wir u. a. herausfinden,
        wann welche Seitenaufrufe getätigt wurden und aus welcher Region sie kommen. Außerdem
        erfassen wir verschiedene Logdateien (z. B. IP-Adresse, Referrer, verwendete Browser und
        Betriebssysteme) und können messen, ob unsere Websitebesucher bestimmte Aktionen
        durchführen (z. B. Klicks).
      </p>
      <p>
        Die Speicherung von Matomo-Cookies und der Einsatz dieses Analyse-Tools erfolgen auf
        Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TTDSG). Die
        Einwilligung ist jederzeit widerrufbar.
      </p>

      <h3>PostHog</h3>
      <p>
        Diese Website nutzt den Analysedienst PostHog. Anbieter ist die PostHog Inc., 2261 Market
        Street #4008, San Francisco, CA 94114, USA. Wir nutzen die EU-Cloud von PostHog; die Daten
        werden auf Servern in Frankfurt am Main (Deutschland) verarbeitet.
      </p>
      <p>
        PostHog läuft auf dieser Website ohne Cookies und ohne Speicherung im Browser (kein Local
        Storage, kein Session Storage). Es werden keine Informationen auf Ihrem Endgerät abgelegt
        oder ausgelesen. Damit Besuche zusammengefasst werden können, bildet PostHog auf seinen
        Servern aus IP-Adresse, Browserkennung und einem täglich wechselnden Zufallswert einen
        Hashwert, der nach spätestens einem Tag nicht mehr zugeordnet werden kann. Die IP-Adresse
        selbst wird nicht gespeichert. Sitzungsaufzeichnungen finden nicht statt.
      </p>
      <p>
        Erfasst werden aufgerufene Seiten, Herkunft des Besuchs (z. B. Suchmaschine oder
        Kampagnenparameter), Gerätetyp, Browser, Scrolltiefe, Klicks auf Seitenelemente sowie, ob ein
        Anfrageformular begonnen und abgeschickt wurde. Inhalte, die Sie in Formulare eingeben, werden
        nicht an PostHog übermittelt. Wir nutzen diese Auswertung, um zu verstehen, an welcher Stelle
        unsere Seiten Fragen offenlassen, und die Website zu verbessern.
      </p>
      <p>
        Rechtsgrundlage ist unser berechtigtes Interesse an der Analyse und Verbesserung unseres
        Webangebots (Art. 6 Abs. 1 lit. f DSGVO). Da keine Informationen auf Ihrem Endgerät
        gespeichert oder ausgelesen werden, ist keine Einwilligung nach § 25 Abs. 1 TDDDG
        erforderlich. Sie können der Verarbeitung jederzeit widersprechen; eine kurze Nachricht an
        uns genügt.
      </p>
      <p>
        Mit PostHog haben wir einen Vertrag zur Auftragsverarbeitung geschlossen. Für einen möglichen
        Zugriff aus den USA gelten die Standardvertragsklauseln der EU-Kommission. Details:{" "}
        <a href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer">
          https://posthog.com/privacy
        </a>
        .
      </p>

      <h3>Google Analytics</h3>
      <p>
        Diese Website nutzt Funktionen des Webanalysedienstes Google Analytics. Anbieter ist die
        Google Ireland Limited („Google“), Gordon House, Barrow Street, Dublin 4, Irland.
      </p>
      <p>
        Google Analytics ermöglicht es dem Websitebetreiber, das Verhalten der Websitebesucher zu
        analysieren. Hierbei erhält der Websitebetreiber verschiedene Nutzungsdaten, wie z. B.
        Seitenaufrufe, Verweildauer, verwendete Betriebssysteme und Herkunft des Nutzers. Diese
        Daten werden in einer User-ID zusammengefasst und dem jeweiligen Endgerät des
        Websitebesuchers zugeordnet.
      </p>
      <p>
        Des Weiteren können wir mit Google Analytics u. a. Ihre Maus- und Scrollbewegungen und
        Klicks aufzeichnen. Ferner verwendet Google Analytics verschiedene Modellierungsansätze, um
        die erfassten Datensätze zu ergänzen und setzt Machine-Learning-Technologien bei der
        Datenanalyse ein.
      </p>
      <p>
        Google Analytics verwendet Technologien, die die Wiedererkennung des Nutzers zum Zwecke der
        Analyse des Nutzerverhaltens ermöglichen (z. B. Cookies oder Device-Fingerprinting). Die von
        Google erfassten Informationen über die Benutzung dieser Website werden in der Regel an
        einen Server von Google in den USA übertragen und dort gespeichert.
      </p>
      <p>
        Die Nutzung dieses Dienstes erfolgt auf Grundlage Ihrer Einwilligung nach Art. 6 Abs. 1
        lit. a DSGVO und § 25 Abs. 1 TTDSG. Die Einwilligung ist jederzeit widerrufbar.
      </p>
      <p>
        Die Datenübertragung in die USA wird auf die Standardvertragsklauseln der EU-Kommission
        gestützt. Details finden Sie hier:{" "}
        <a
          href="https://privacy.google.com/businesses/controllerterms/mccs/"
          target="_blank"
          rel="noreferrer"
        >
          https://privacy.google.com/businesses/controllerterms/mccs/
        </a>
        .
      </p>

      <h4>Google Signals</h4>
      <p>
        Wir nutzen Google Signals. Wenn Sie unsere Website besuchen, erfasst Google Analytics u. a.
        Ihren Standort, Suchverlauf und YouTube-Verlauf sowie demografische Daten (Besucherdaten).
        Diese Daten können mithilfe von Google Signals für personalisierte Werbung verwendet werden.
        Wenn Sie über ein Google-Konto verfügen, werden die Besucherdaten von Google Signals mit
        Ihrem Google-Konto verknüpft und für personalisierte Werbebotschaften verwendet. Die Daten
        werden außerdem für die Erstellung anonymisierter Statistiken zum Nutzerverhalten unserer
        Websitebesucher verwendet.
      </p>

      <h4>Google Ads / Remarketing</h4>
      <p>
        Wir nutzen die Werbefunktionen von Google (z. B. Google Ads und Remarketing), um auf Basis
        Ihres Nutzungsverhaltens interessenbezogene Werbung auszuspielen und den Erfolg unserer
        Werbekampagnen zu messen (Conversion-Tracking). Diese Funktionen werden nur nach Ihrer
        Einwilligung aktiviert (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TTDSG). Die Einwilligung
        ist jederzeit widerrufbar.
      </p>

      <h4>Auftragsverarbeitung</h4>
      <p>
        Wir haben mit Google einen Vertrag zur Auftragsverarbeitung abgeschlossen und setzen die
        strengen Vorgaben der deutschen Datenschutzbehörden bei der Nutzung von Google Analytics
        vollständig um.
      </p>

      <h2>6. Plugins und Tools</h2>

      <h3>Google Web Fonts (lokales Hosting)</h3>
      <p>
        Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten so genannte Web Fonts, die
        von Google bereitgestellt werden. Die Google Fonts sind lokal installiert. Eine Verbindung
        zu Servern von Google findet dabei nicht statt.
      </p>
      <p>
        Weitere Informationen zu Google Web Fonts finden Sie unter{" "}
        <a href="https://developers.google.com/fonts/faq" target="_blank" rel="noreferrer">
          https://developers.google.com/fonts/faq
        </a>{" "}
        und in der Datenschutzerklärung von Google:{" "}
        <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noreferrer">
          https://policies.google.com/privacy?hl=de
        </a>
        .
      </p>

      <h3>Google Maps</h3>
      <p>
        Diese Seite nutzt den Kartendienst Google Maps. Anbieter ist die Google Ireland Limited
        („Google“), Gordon House, Barrow Street, Dublin 4, Irland.
      </p>
      <p>
        Zur Nutzung der Funktionen von Google Maps ist es notwendig, Ihre IP-Adresse zu speichern.
        Diese Informationen werden in der Regel an einen Server von Google in den USA übertragen und
        dort gespeichert. Der Anbieter dieser Seite hat keinen Einfluss auf diese Datenübertragung.
        Wenn Google Maps aktiviert ist, kann Google zum Zwecke der einheitlichen Darstellung der
        Schriftarten Google Web Fonts verwenden. Beim Aufruf von Google Maps lädt Ihr Browser die
        benötigten Web Fonts in ihren Browsercache, um Texte und Schriftarten korrekt anzuzeigen.
      </p>
      <p>
        Die Nutzung von Google Maps erfolgt im Interesse einer ansprechenden Darstellung unserer
        Online-Angebote und an einer leichten Auffindbarkeit der von uns auf der Website angegebenen
        Orte. Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung
        ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TTDSG, soweit
        die Einwilligung die Speicherung von Cookies oder den Zugriff auf Informationen im Endgerät
        des Nutzers (z. B. Device-Fingerprinting) im Sinne des TTDSG umfasst. Die Einwilligung ist
        jederzeit widerrufbar.
      </p>
      <p>
        Die Datenübertragung in die USA wird auf die Standardvertragsklauseln der EU-Kommission
        gestützt. Details finden Sie hier:{" "}
        <a
          href="https://privacy.google.com/businesses/gdprcontrollerterms/"
          target="_blank"
          rel="noreferrer"
        >
          https://privacy.google.com/businesses/gdprcontrollerterms/
        </a>{" "}
        und{" "}
        <a
          href="https://privacy.google.com/businesses/gdprcontrollerterms/sccs/"
          target="_blank"
          rel="noreferrer"
        >
          https://privacy.google.com/businesses/gdprcontrollerterms/sccs/
        </a>
        .
      </p>
      <p>
        Mehr Informationen zum Umgang mit Nutzerdaten finden Sie in der Datenschutzerklärung von
        Google:{" "}
        <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noreferrer">
          https://policies.google.com/privacy?hl=de
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}
