"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function LegalPage({ lang }: { lang: string }) {
  const { language } = useLanguage();
  const currentLang = lang || language;

  return (
    <motion.div
      className="w-[93%] lg:w-[65%] py-28 container px-4 sm:px-6 lg:px-8 mx-auto"
      initial="initial"
      animate="animate"
      variants={{
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { staggerChildren: 0.1 } },
      }}
    >
      <motion.h1
        className="text-4xl font-bold mb-8 text-center"
        variants={fadeInUp}
      >
        Legal
      </motion.h1>
      <motion.h2
        className="text-4xl mb-8 text-left"
        variants={fadeInUp}
      >
        Terms of Service
      </motion.h2>
      <motion.h3
        className="text-3xl mb-8 text-left"
        variants={fadeInUp}
      >
        DISCLAIMER
      </motion.h3>
      <motion.section className="mb-12 text-left" variants={fadeInUp}>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "All information and files — both in source and compiled form — are provided on an as is basis. No guarantees or warranties are given or implied. The user assumes all risks of any damages that may occur, including but not limited to loss of data, damages to hardware, or loss of business profits. Please use at your own risk. Note that unless explicitly allowed by the warranty covering your device, it should be assumed that any warranty accompanying your device will be voided if you tamper with either the system software or the hardware."
            : "すべての情報およびファイル（ソースコードかその成果物かを問わず）は、「現状のまま」提供されます。いかなる保証も明示的・黙示的に行われるものではありません。データの消失、ハードウェアの損傷、事業利益の損失など、発生しうるあらゆる損害のリスクは、ユーザー自身が負うものとします。ご利用は自己責任で行ってください。なお、デバイスに付帯する保証において明示的に許可されている場合を除き、システムソフトウェアやハードウェアに手を加えた（改造した）場合、そのデバイスの保証は無効となる可能性があります。"}
        </p>
      </motion.section>
      <motion.h3
        className="text-3xl mb-8 text-left"
        variants={fadeInUp}
      >
        TERMS OF USE
      </motion.h3>
      <motion.section className="mb-12 text-left" variants={fadeInUp}>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "Certain images, logos, pictures, and other works originating with organizations other than WitAqua may be or are the trademarks and/or service marks of those other organizations and are subject to the laws of the countries in which they are registered. WitAqua's use of such material is made within the scope of the limitations on copyright set forth in the Copyright Act of Japan, including the provisions on quotation (Article 32), and, with respect to trademarks, within the scope to which the effect of trademark rights does not extend under Article 26 of the Trademark Act of Japan. If you wish to use copyrighted material from this site for purposes beyond those permitted under the Copyright Act of Japan, you must obtain permission from the copyright owner. Requests for removal of copyrighted material may be sent via direct message on X or through our Discord server."
            : "WitAqua以外の組織に由来する一部の画像、ロゴ、写真その他の著作物は、当該組織の商標またはサービスマークである場合があり、それぞれの登録国の法律に従います。WitAquaによるこれらの利用は、日本の著作権法に定める権利制限規定（第32条の引用を含む）の範囲内、および商標については商標法第26条により商標権の効力が及ばない範囲内で行われています。本サイトの著作物を、著作権法で認められる範囲を超えてご自身の目的のために利用される場合は、著作権者の許諾を得てください。著作物の削除に関するご要望は、XのダイレクトメッセージまたはDiscordサーバーにてお寄せください。"}
        </p>
      </motion.section>
      <motion.h2
        className="text-4xl mb-8 text-left"
        variants={fadeInUp}
      >
        Privacy Policy
      </motion.h2>
      <motion.section className="mb-12 text-left" variants={fadeInUp}>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "Your privacy is important to WitAqua. Our Privacy Policy explains how we collect, use, disclose, transfer, and store your information. Please take a moment to familiarize yourself with our privacy practices. WitAqua provides an after-market operating system and applications for various mobile devices."
            : "WitAquaでは、お客様のプライバシーを大切に考えています。当グループのプライバシーポリシーでは、お客様の情報をどのように収集、使用、開示、転送、および保存するかについて説明しています。当グループのプライバシーに関する取り組みについて、ぜひご一読ください。 WitAquaは、さまざまなモバイルデバイス向けのアフターマーケット・オペレーティングシステムおよびアプリケーションを提供しています。"}
        </p>
      </motion.section>
      <motion.h3
        className="text-3xl mb-8 text-left"
        variants={fadeInUp}
      >
        INFORMATION WE HAVE
      </motion.h3>
      <motion.section className="mb-12 text-left" variants={fadeInUp}>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "Certain information (e.g. a device unique anonymized ID, device model, etc.) is transmitted to us solely for the purpose of measuring non-personally identifiable installation metrics. Unless otherwise stated below, this information is not used for any other purpose."
            : "特定の情報（デバイス固有の匿名化されたID、デバイスモデルなど）は、個人を特定できないインストール関連の指標を測定する目的のみで、当グループに送信されます。以下に別段の定めがある場合を除き、この情報が他の目的で使用されることはありません。"}
        </p>
        <ol className="list-decimal pl-6 mb-4">
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "Information we store from the device, when opted-in for:"
              : "お客様が同意された場合、デバイスから以下の情報を保存します"}
            <ul className="list-disc pl-6 mt-2">
              <li>
                {currentLang === "en"
                  ? "The unique anonymous ID of the device (this ID changes upon device factory reset)"
                  : "デバイス固有の匿名化されたID（このIDは、デバイスを工場出荷時の状態にリセットすると変更されます）"}
              </li>
              <li>
                {currentLang === "en"
                  ? "The device model"
                  : "デバイスモデル"}
              </li>
              <li>
                {currentLang === "en"
                  ? "The version(s) of our software installed on the device"
                  : "デバイスにインストールされている当グループのソフトウェアのバージョン"}
              </li>
              <li>
                {currentLang === "en"
                  ? "The country from which the device registered"
                  : "デバイスが登録された国"}
              </li>
              <li>
                {currentLang === "en"
                  ? "The wireless carrier(s) to which the device is actively registered"
                  : "デバイスがアクティブに登録されている通信事業者"}
              </li>
            </ul>
          </li>
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "Information we store from the contributions to our code review platform (Gerrit)"
              : "コードレビュープラットフォーム (Gerrit) への貢献から保存する情報"}
            <ul className="list-disc pl-6 mt-2">
              <li>
                {currentLang === "en"
                  ? "Email addresses for registration and to facilitate review"
                  : "登録およびレビューを円滑に行うためのメールアドレス"}
              </li>
              <li>
                {currentLang === "en"
                  ? "IP addresses, SSH activity, and API access may be logged for rate limiting or to prevent abuse"
                  : "IPアドレス、SSH履歴、およびAPIアクセスは、レート制限や悪用防止のため記録される場合があります"}
              </li>
            </ul>
          </li>
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "Additional information you may provide us"
              : "お客様が提供される追加情報"}
            <ul className="list-disc pl-6 mt-2">
              <li>
                {currentLang === "en"
                  ? "Bug reports submitted to assist in providing support may contain Personally Identifiable Information (PII). While we will do our best to prevent the collection of this information from processes within our control, your usage and submission of this data may contain PII and you should take steps to sanitize and validate this data prior to submission."
                  : "サポート提供の目的で提出されるバグ報告には、個人を特定できる情報が含まれる可能性があります。当グループは管理下にあるプロセスにおいてこうした情報が収集されないよう最善を尽くしますが、お客様によるデータの利用や提出の過程で上記の情報が含まれてしまうことがあります。そのため、データを提出する前に、適切な処理（情報の削除や修正など）を行い、内容を確認するようにしてください。"}
              </li>
            </ul>
          </li>
        </ol>
      </motion.section>
      <motion.h3
        className="text-3xl mb-8 text-left"
        variants={fadeInUp}
      >
        OPT-OUT
      </motion.h3>
      <motion.section className="mb-12 text-left" variants={fadeInUp}>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "You may opt-out of WitAqua device statistics via the Privacy menu in Settings on the device."
            : "WitAqua デバイスの統計情報は、デバイスの設定内のプライバシーメニューからオプトアウトできます。"}
        </p>
      </motion.section>
      <motion.h3
        className="text-3xl mb-8 text-left"
        variants={fadeInUp}
      >
        WEB
      </motion.h3>
      <motion.section className="mb-12 text-left" variants={fadeInUp}>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "As is true of most websites, we gather some information automatically and store it in log files. This information includes Internet Protocol (IP) addresses, browser type (and version) and language, Internet service provider (ISP), referring and exit pages, operating system, date/time stamp, and clickstream data."
            : "多くのウェブサイトと同様に、当グループでは自動的に情報を収集し、それをログファイルに保存しています。この情報には、インターネットプロトコル（IP）アドレス、ブラウザの種類（およびバージョン）と言語、インターネットサービスプロバイダー（ISP）、参照元ページおよび離脱ページ、オペレーティングシステム、日時、クリックストリームデータなどが含まれます。"}
        </p>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "We may collect information regarding user activities on our website and from our other products and services. This information is aggregated and used to help us provide more useful information to our users to understand which parts of our website, products, and services are of most interest, and for general system diagnostics. Aggregated data is considered non-personal information for the purposes of this Privacy Policy."
            : "当グループは、ウェブサイト上でのユーザーの活動に関する情報や、その他の製品・サービスから得られる情報を収集することがあります。これらの情報は集約された上で、ユーザーにとってより有益な情報を提供するため、ウェブサイト、製品、サービスのどの部分が最も関心を集めているかを把握するため、また、一般的なシステム診断のために利用されます。本プライバシーポリシーにおいて、集約されたデータは個人情報には該当しないものとみなされます。"}
        </p>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "We do not knowingly collect personal information from children under 13 except where a parent has set up an account for their child and provided WitAqua with verified parental consent. If we learn that we have collected the personal information of a child under 13 without first receiving verifiable parental consent we will take steps to delete the information as soon as possible."
            : "当グループは、13歳未満の子供から意図的に個人情報を収集することはありません。ただし、保護者が子供のためにアカウントを作成し、WitAquaに対して確認可能な保護者の同意を提供した場合はこの限りではありません。確認可能な保護者の同意を得ることなく13歳未満の子供の個人情報を収集してしまったことが判明した場合には、速やかに当該情報を削除する措置を講じます。"}
        </p>
      </motion.section>
      <motion.h3
        className="text-3xl mb-8 text-left"
        variants={fadeInUp}
      >
        INFORMATION WE MAY SHARE
      </motion.h3>
      <motion.section className="mb-12 text-left" variants={fadeInUp}>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "We do not share your information with companies, organizations, or individuals outside of WitAqua unless one of the following circumstances applies:"
            : "当グループは、以下のいずれかの状況が適用される場合を除き、WitAqua以外の企業、組織、個人とお客様の情報を共有することはありません。"}
        </p>
        <ul className="list-disc pl-6 mt-2">
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "With your consent (Submission of bug reports to our bug tracking platform is considered consent.)"
              : "お客様の同意がある場合（バグ追跡プラットフォームへのバグ報告の提出は、同意があるものとみなされます）"}
          </li>
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "When legally required."
              : "法律で要求される場合。"}
          </li>
        </ul>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "When using our code review platform (Gerrit), you agree that:"
            : "コードレビュープラットフォーム (Gerrit) を使用する場合、以下のことに同意したものとみなされます。"}
        </p>
        <ul className="list-disc pl-6 mt-2">
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "During account creation, we collect your name, username, and email from a third party. This data is immediately made public."
              : "アカウント作成時に、第三者からお客様の氏名、ユーザー名、メールアドレスを収集します。このデータは直ちに公開されます。"}
          </li>
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "Your name and email address will become embedded and part of the code, which will be publicly available. You understand that the removal of this information would be impermissibly destructive to the project and the interests of all who contribute, utilize, and benefit from it. You waive any right to request erasure, removal, or rectification of this information under any applicable privacy or other law and understand that providing this information is required to contribute to the project."
              : "お客様の名前とメールアドレスはコードに埋め込まれ、公開されます。お客様は、この情報の削除がプロジェクトおよびそれに貢献し、利用し、利益を得るすべての人々の利益に対して許容できないほど破壊的であることを理解しています。お客様は、適用されるプライバシー法またはその他の法律の下で、この情報の消去、削除、または訂正を要求する権利を放棄し、この情報を提供することがプロジェクトに貢献するために必要であることを理解しています。"}
          </li>
        </ul>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "We will share the information we have with entities outside of WitAqua if we have a good faith belief that access, use, preservation, or disclosure of the information is necessary to:"
            : "当グループは、情報へのアクセス、使用、保存、または開示が必要であると判断した場合、WitAqua以外の組織と情報を共有します。"}
        </p>
        <ul className="list-disc pl-6 mt-2">
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "meet any applicable law, regulation, legal process or enforceable governmental request."
              : "適用される法律、規制、法的手続き、または強制力のある政府の要求に従うため。"}
          </li>
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "enforce applicable Terms of Service, including investigation of potential violations."
              : "適用される利用規約を施行するため、潜在的な違反の調査を含む。"}
          </li>
          <li className="text-lg mb-4">
            {currentLang === "en"
              ? "detect, prevent, or otherwise address fraud, security, or technical issues."
              : "詐欺、セキュリティ、または技術的な問題を検出、防止、またはその他の方法で対処するため。"}
          </li>
          <li className="text-lg mb-4">
            {currentLang === "en"
            ? "protect against harm to the rights, property, or safety of WitAqua, our users, or the public as required or permitted by law."
            : "法律で要求または許可される場合、WitAqua、当グループのユーザー、または一般市民の権利、財産、安全を保護するため。"}
          </li>
        </ul>
        <p className="text-lg mb-4">
          {currentLang === "en"
            ? "We will update this privacy policy as needed so that it is current, accurate, and as clear as possible."
            : "このプライバシーポリシーは、常に最新で正確かつ明確であるように、必要に応じて更新されます。"}
        </p>
      </motion.section>
    </motion.div>
  );
}
