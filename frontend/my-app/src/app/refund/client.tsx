"use client";

export default function ReturnsClient() {
  const supportEmail = "support@arcadesticklabs.co.uk";

  return (
    <main className="max-w-4xl mx-auto px-6 py-12 text-gray-800 dark:text-gray-100 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Returns & Refund Policy</h1>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
        Last Updated: 24 December 2026
      </p>

      <section className="space-y-6">
        <p>
          At <strong>ArcadeStickLabs</strong>, we want you to be happy with your
          purchase. If something isn't right, we're here to help.
        </p>

        <p>
          We offer a <strong>30-day returns policy</strong> on eligible
          products, giving you additional flexibility beyond your statutory
          consumer rights.
        </p>

        <p>
          This policy explains how to request a return, exchange, or refund.
          Nothing in this policy affects your rights under UK consumer law.
        </p>

        {/* 1. RETURN POLICY */}
        <h2 className="text-2xl font-semibold mt-8">
          1. Our 30-Day Returns Policy
        </h2>

        <p>
          If you change your mind about a purchase, you can request a return
          within <strong>30 calendar days of receiving your order</strong>.
        </p>

        <p>
          For change-of-mind returns made under our extended voluntary policy,
          after the statutory cancellation period has expired:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            Items must be unused, uninstalled, and in a resaleable condition.
          </li>
          <li>
            Products must not have been modified or damaged after delivery.
          </li>
          <li>
            Original accessories, cables, manuals, and included components must
            be returned.
          </li>
          <li>
            Original packaging should be included wherever reasonably possible.
          </li>
          <li>
            You must notify us within 30 days of delivery and send the items
            back within 14 days of notifying us.
          </li>
        </ul>

        <p>
          These additional conditions apply to our voluntary returns policy and
          do not limit your statutory cancellation rights or rights concerning
          faulty goods.
        </p>

        {/* 2. STATUTORY CANCELLATION RIGHTS */}
        <h2 className="text-2xl font-semibold mt-8">
          2. Your Statutory Right to Cancel
        </h2>

        <p>
          Under the Consumer Contracts Regulations 2013, UK consumers generally
          have the right to cancel an online purchase without giving a reason
          within <strong>14 calendar days</strong> after receiving their goods,
          subject to certain exceptions.
        </p>

        <p>
          If an order is delivered in multiple instalments, the cancellation
          period generally runs from receipt of the last item.
        </p>

        <p>
          After notifying us of your decision to cancel, you have a further{" "}
          <strong>14 days</strong> to send the goods back.
        </p>

        <p>
          You may inspect products as you reasonably would in a physical shop.
          Opening packaging does not, by itself, remove your cancellation
          rights.
        </p>

        <p>
          However, we may make a proportionate deduction if handling beyond what
          is necessary to establish the nature, characteristics, and functioning
          of the goods has reduced their value, where permitted by law.
        </p>

        <p>
          You do not need our approval to exercise your statutory right to
          cancel. Please notify us clearly by email before the cancellation
          deadline.
        </p>

        {/* 3. REQUESTING A RETURN */}
        <h2 className="text-2xl font-semibold mt-8">
          3. How to Request a Return
        </h2>

        <p>
          To request a return, please email{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-pink-600 dark:text-pink-400 underline"
          >
            {supportEmail}
          </a>
          .
        </p>

        <p>Please include:</p>

        <ul className="list-disc pl-6 space-y-2">
          <li>Your order number.</li>
          <li>Your full name and contact email.</li>
          <li>The product or products you wish to return.</li>
          <li>Whether you are requesting a refund or an exchange.</li>
          <li>
            A brief explanation of the issue, if applicable. No reason is
            required for a statutory cancellation.
          </li>
        </ul>

        <p>
          We will provide the appropriate return address and packing
          instructions. Please package the items securely to help prevent damage
          during their return journey.
        </p>

        <p>
          We recommend using a tracked postal service and keeping your proof of
          postage.
        </p>

        {/* 4. RETURN SHIPPING */}
        <h2 className="text-2xl font-semibold mt-8">
          4. Return Shipping Costs
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Change-of-mind returns:</strong> You are responsible for the
            direct cost of return postage, where this responsibility has been
            disclosed before purchase.
          </li>
          <li>
            <strong>Faulty, damaged, or incorrect items:</strong>{" "}
            ArcadeStickLabs will cover reasonable return postage costs when the
            return is covered by your statutory rights.
          </li>
          <li>
            <strong>Exchanges:</strong> Any applicable shipping arrangements
            will be confirmed before proceeding.
          </li>
        </ul>

        <p>
          Please contact us before returning a faulty or incorrect item so we
          can arrange an appropriate return method.
        </p>

        {/* 5. REFUNDS */}
        <h2 className="text-2xl font-semibold mt-8">5. Refund Processing</h2>

        <p>
          Refunds will be issued to the original payment method used at
          checkout, unless you expressly agree otherwise.
        </p>

        <p>
          For statutory cancellations, we will refund payments without undue
          delay and no later than 14 days after receiving the returned goods or,
          if earlier, receiving evidence that they have been sent back.
        </p>

        <p>
          If you cancel an entire order within the statutory cancellation
          period, we will also refund the original standard delivery charge,
          where required by law. Extra charges for premium delivery options are
          not necessarily refundable.
        </p>

        <p>
          For change-of-mind returns under our extended voluntary policy after
          the statutory cancellation period, we will refund the eligible product
          price within 14 days of receiving and checking the returned goods.
          Original delivery charges are not refunded unless required by law.
        </p>

        <p>
          We do not charge restocking or administration fees for eligible
          returns.
        </p>

        <p>
          Refunds are processed through <strong>Stripe</strong> or{" "}
          <strong>PayPal</strong>, depending on your original payment method.
          Your bank or payment provider may require additional time to display
          the refund.
        </p>

        {/* 6. FAULTY OR DAMAGED ITEMS */}
        <h2 className="text-2xl font-semibold mt-8">
          6. Damaged, Faulty, or Incorrect Items
        </h2>

        <p>
          If your order arrives damaged, faulty, incomplete, or different from
          what you ordered, please contact us as soon as reasonably possible at{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-pink-600 dark:text-pink-400 underline"
          >
            {supportEmail}
          </a>
          .
        </p>

        <p>
          Where possible, please provide photographs of the issue and packaging
          to help us investigate. Photographs are not a condition of exercising
          your statutory rights.
        </p>

        <p>
          Under the Consumer Rights Act 2015, consumers generally have a
          short-term right to reject faulty goods within 30 days and obtain a
          refund. Further rights to repair, replacement, price reduction, or
          refund may apply after that period.
        </p>

        <p>
          We will assess the issue and provide the appropriate remedy in
          accordance with your statutory rights.
        </p>

        <p>
          <strong>
            ArcadeStickLabs is responsible for goods damaged or lost during
            delivery to you
          </strong>
          , until they come into your physical possession or that of a person
          you nominate, subject to the legal exception where you independently
          arrange a carrier not offered by us.
        </p>

        <p>
          If goods are damaged or lost while being delivered by our courier, we
          will work with the delivery provider to resolve the issue. You will
          not be required to pursue the courier yourself instead of exercising
          your rights against us.
        </p>

        {/* 7. EXCLUSIONS */}
        <h2 className="text-2xl font-semibold mt-8">7. Returns Exclusions</h2>

        <p>Our voluntary change-of-mind returns policy does not cover:</p>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            Products that have been used, installed, altered, or damaged by the
            customer and are no longer in resaleable condition.
          </li>
          <li>
            Products made to your individual specifications or clearly
            personalised, where an applicable cancellation exception applies.
          </li>
          <li>
            Returns requested outside our voluntary 30-day returns window.
          </li>
        </ul>

        <p>
          These exclusions do not remove statutory remedies for faulty,
          misdescribed, or otherwise non-conforming goods.
        </p>

        <p>
          Standard, off-the-shelf products do not become exempt from statutory
          cancellation rights merely because they are electronic components or
          have been removed from their packaging.
        </p>

        {/* 8. EXCHANGES */}
        <h2 className="text-2xl font-semibold mt-8">8. Exchanges</h2>

        <p>
          If you need a different product, please contact us within the
          applicable returns period.
        </p>

        <p>
          Exchanges for change-of-mind purchases are subject to product
          eligibility and stock availability. Alternatively, you may return an
          eligible item for a refund and place a new order.
        </p>

        <p>
          Where goods are faulty, your statutory rights to repair or replacement
          will be respected.
        </p>

        {/* 9. MISSING REFUNDS */}
        <h2 className="text-2xl font-semibold mt-8">
          9. Late or Missing Refunds
        </h2>

        <p>
          If we have confirmed that your refund has been issued but it has not
          appeared in your account, please check with your bank or payment
          provider.
        </p>

        <p>
          If you still cannot locate it, contact us and we will investigate the
          payment status.
        </p>

        {/* 10. STATUTORY RIGHTS */}
        <h2 className="text-2xl font-semibold mt-8">
          10. Your Consumer Rights
        </h2>

        <p>
          This Returns & Refund Policy is intended to provide clear information
          and additional flexibility for our customers.
        </p>

        <p>
          Nothing in this policy excludes, restricts, or replaces your statutory
          rights under applicable UK consumer protection legislation, including
          the Consumer Rights Act 2015 and the Consumer Contracts Regulations
          2013.
        </p>

        {/* 11. CONTACT */}
        <h2 className="text-2xl font-semibold mt-8">11. Contact Us</h2>

        <p>
          For questions regarding returns, refunds, damaged products, or
          exchanges, please email{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-pink-600 dark:text-pink-400 underline"
          >
            {supportEmail}
          </a>
          .
        </p>

        <p>
          We aim to respond to customer enquiries within 24 hours, although
          responses may take longer during weekends or public holidays.
        </p>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-8">
          ArcadeStickLabs — UK-based arcade gaming components and accessories
          retailer.
        </p>
      </section>
    </main>
  );
}
