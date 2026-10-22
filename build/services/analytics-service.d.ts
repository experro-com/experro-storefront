export declare class AnalyticsService {
    static isAnalyticsEnabled(): any;
    /**
     * Opt out of the GA4 (gtag) event this call would emit.
     *
     * Every track* method below takes a `skipGA4Event` flag. It defaults to false, so
     * nothing changes for a caller that does not pass it — the GA4 event still fires
     * exactly as before. Pass true and this call emits no gtag event.
     *
     * For themes that build their own GA4 payloads. The events here go straight to GA4
     * through gtag and bypass GTM, so a theme that also pushes the same event to a data
     * layer would have both copies counted — and the GTM-side destinations (Meta,
     * Klaviyo, TikTok…) would never see the gtag one at all. Per-call rather than global
     * so a theme can hand over the events it reports itself and leave the rest alone.
     *
     * Only the gtag path is affected. Experro's own analytics (`window.ExpAnalytics`)
     * keeps recording everything regardless.
     */
    static isGAEnabled(skipGA4Event?: boolean): Promise<unknown>;
    static themeCurrency(): string;
    static gTagCurrency(): any;
    static login(email: any, sourceType?: string, loginMethod?: string, custom_ga4_data?: any, skipGA4Event?: boolean): Promise<void>;
    static logout(): Promise<void>;
    static initUserDetails(): void;
    static initAnalyticsSession(): void;
    static updateUserDetails(userDetails: any, skipGA4Event?: boolean): Promise<boolean>;
    static trackPageView({ pageTitle, pageUrl }: {
        pageTitle: any;
        pageUrl: any;
    }): void;
    static trackEvent({ eventName, count, sum, dur, eventData, skipGA4Event }: {
        eventName: any;
        count: any;
        sum: any;
        dur: any;
        eventData: any;
        skipGA4Event?: boolean;
    }): Promise<void>;
    static trackProductSearched({ search_location, searchTerm, noOfResults, sku, products_detail, used_suggestion, search_source, facets, custom_ga4_data, skipGA4Event }: {
        search_location?: string;
        searchTerm: string | undefined;
        noOfResults: number | undefined;
        sku?: string[];
        products_detail?: string[] | undefined;
        used_suggestion?: string;
        search_source?: string;
        facets?: any;
        custom_ga4_data?: any;
        skipGA4Event?: boolean;
    }): Promise<void>;
    static trackAcImpression({ noOfResults, acSource, searchTerm, items }: any): Promise<void>;
    static trackAcImpressionZero({ noOfResults, acSource, searchTerm, }: any): Promise<void>;
    static trackAcClick({ usedSuggestion, acSource, searchTerm }: any): Promise<void>;
    static trackWidgetViewed({ noOfResults, products_detail, sku, algorithm, rule, rule_type, widget_id, context_type, context_data, category, variant, pageType, pageMetaId, pageDisplayName }: any): Promise<void>;
    static trackProductViewed({ sku, mode, searchTerm, search_location, category, collection, price, name, brand, productCategories, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, facets, custom_ga4_data, skipGA4Event }: any): Promise<void>;
    static trackProductVarientViewed({ sku, variant_sku, mode, searchTerm, search_location, category, collection, price, name, brand, productCategories, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, facets }: any): Promise<void>;
    static trackCategoryViewed({ categoryName, items, categoryId, provider_id, sku, products_detail, used_suggestion, search_source, facets, custom_ga4_data, skipGA4Event }: {
        categoryName: string;
        items: any;
        categoryId: string;
        provider_id: string;
        sku?: string[];
        products_detail?: string[] | undefined;
        used_suggestion?: string;
        search_source?: string;
        facets?: any;
        custom_ga4_data?: any;
        skipGA4Event?: boolean;
    }): Promise<void>;
    static trackCollectionViewed({ collectionName, items, collectionId, sku, products_detail, used_suggestion, search_source, facets, custom_ga4_data, skipGA4Event }: {
        collectionName: string;
        items: any;
        collectionId: string;
        sku?: string[];
        products_detail?: string[] | undefined;
        used_suggestion?: string;
        search_source?: string;
        facets?: any;
        custom_ga4_data?: any;
        skipGA4Event?: boolean;
    }): Promise<void>;
    static trackProductAddedToCart({ sku, variantSku, mode, searchTerm, search_location, category, collection, totalValue, quantity, price, name, brand, productCategories, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, facets, custom_ga4_data, skipGA4Event }: any): Promise<void>;
    static trackProductRemovedFromCart({ sku, name, mode, brand, price, totalValue, quantity, productCategories, variant_sku, searchTerm, category, collection, search_location, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, facets, custom_ga4_data, skipGA4Event }: any): Promise<void>;
    static sanitizeProducts(products: any): any;
    static trackCartViewed({ totalValue, totalQuantity, cartId, baseAmount, cartAmount, discountAmount, items, products, custom_ga4_data, skipGA4Event }: any): Promise<void>;
    static trackCheckoutInitiated({ items, totalValue, cartId, totalQuantity, products, custom_ga4_data, skipGA4Event }: any): Promise<void>;
    static trackCheckoutCompleted({ items, totalValue, cartId, orderId, totalQuantity, subtotal_tax, currency_code, base_handling_cost, base_shipping_cost, discount_amount, handling_cost_ex_tax, shipping_cost_ex_tax, subtotal_ex_tax, total_ex_tax, wrapping_cost_ex_tax, payment_method, shipping_method, products, custom_ga4_data, skipGA4Event }: any): Promise<void>;
    static trackWidgetLoaded({ widgetId, widgetName, type, algorithm }: {
        widgetId: any;
        widgetName: any;
        type: any;
        algorithm: any;
    }): Promise<void>;
}
