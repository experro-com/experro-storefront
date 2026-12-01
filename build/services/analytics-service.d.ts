export declare class AnalyticsService {
    static isAnalyticsEnabled(): any;
    static isGAEnabled(): Promise<unknown>;
    static themeCurrency(): string;
    static gTagCurrency(): any;
    static getDeviceId(): any;
    static readStoredExperiments(deviceId: string): any;
    static storeExperiments(experiments: any, source: string, url?: any, componentId?: string): void;
    static removeEndedComponentExperiments(componentId: string, experiments?: any): void;
    static writeStoredExperiments(deviceId: string, experiments: any[]): void;
    static mergeStoredExperiments(experiments?: any): any[];
    static withStoredExperiments(eventData?: any): any;
    static login(email: any, sourceType?: string, loginMethod?: string, custom_ga4_data?: any): Promise<void>;
    static logout(): Promise<void>;
    static initUserDetails(): void;
    static initAnalyticsSession(): void;
    static updateUserDetails(userDetails: any): Promise<boolean>;
    static trackPageView({ pageTitle, pageUrl, experiments }: {
        pageTitle: any;
        pageUrl: any;
        experiments: any;
    }): void;
    static trackEvent({ eventName, count, sum, dur, eventData }: {
        eventName: any;
        count: any;
        sum: any;
        dur: any;
        eventData: any;
    }): Promise<void>;
    static trackProductSearched({ search_location, searchTerm, noOfResults, sku, products_detail, used_suggestion, search_source, facets, custom_ga4_data, experiments }: {
        search_location?: string;
        searchTerm: string | undefined;
        noOfResults: number | undefined;
        sku?: string[];
        products_detail?: string[] | undefined;
        used_suggestion?: string;
        search_source?: string;
        facets?: any;
        custom_ga4_data?: any;
        experiments?: any;
    }): Promise<void>;
    static trackAcImpression({ noOfResults, acSource, searchTerm, items }: any): Promise<void>;
    static trackAcImpressionZero({ noOfResults, acSource, searchTerm, }: any): Promise<void>;
    static trackAcClick({ usedSuggestion, acSource, searchTerm }: any): Promise<void>;
    static trackWidgetViewed({ noOfResults, products_detail, sku, algorithm, rule, rule_type, widget_id, context_type, context_data, category, variant, pageType, pageMetaId, pageDisplayName }: any): Promise<void>;
    static trackProductViewed({ sku, mode, searchTerm, search_location, category, collection, price, name, brand, productCategories, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, product_option, facets, custom_ga4_data, experiments }: any): Promise<void>;
    static trackProductVarientViewed({ sku, variant_sku, mode, searchTerm, search_location, category, collection, price, name, brand, productCategories, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, product_option, facets, experiments }: any): Promise<void>;
    static trackCategoryViewed({ categoryName, items, categoryId, provider_id, sku, products_detail, used_suggestion, search_source, facets, custom_ga4_data, experiments }: {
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
        experiments?: any;
    }): Promise<void>;
    static trackCollectionViewed({ collectionName, items, collectionId, sku, products_detail, used_suggestion, search_source, facets, custom_ga4_data, experiments }: {
        collectionName: string;
        items: any;
        collectionId: string;
        sku?: string[];
        products_detail?: string[] | undefined;
        used_suggestion?: string;
        search_source?: string;
        facets?: any;
        custom_ga4_data?: any;
        experiments?: any;
    }): Promise<void>;
    static trackProductAddedToCart({ sku, variantSku, mode, searchTerm, search_location, category, collection, totalValue, quantity, price, name, brand, productCategories, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, product_option, facets, custom_ga4_data, experiments }: any): Promise<void>;
    static trackProductRemovedFromCart({ sku, name, mode, brand, price, totalValue, quantity, productCategories, variant_sku, searchTerm, category, collection, search_location, is_primary_algorithm, is_secondary_algorithm, algorithm, is_merchandising, rule, rule_type, widget_id, context_type, context_data, variant, rules, mode_details, product_option, facets, custom_ga4_data, experiments }: any): Promise<void>;
    static sanitizeProducts(products: any): any;
    static trackCartViewed({ totalValue, totalQuantity, cartId, baseAmount, cartAmount, discountAmount, items, products, custom_ga4_data, experiments }: any): Promise<void>;
    static trackCheckoutInitiated({ items, totalValue, cartId, totalQuantity, products, custom_ga4_data, experiments }: any): Promise<void>;
    static trackCheckoutCompleted({ items, totalValue, cartId, orderId, totalQuantity, subtotal_tax, currency_code, base_handling_cost, base_shipping_cost, discount_amount, handling_cost_ex_tax, shipping_cost_ex_tax, subtotal_ex_tax, total_ex_tax, wrapping_cost_ex_tax, payment_method, shipping_method, products, custom_ga4_data, experiments }: any): Promise<void>;
    static trackWidgetLoaded({ widgetId, widgetName, type, algorithm }: {
        widgetId: any;
        widgetName: any;
        type: any;
        algorithm: any;
    }): Promise<void>;
    static trackComponentViewed({ experiments, component_name, component_id }: {
        experiments: any;
        component_name: any;
        component_id: any;
    }): Promise<void>;
    static trackComponentClicked({ experiments, component_name, component_id }: {
        experiments: any;
        component_name: any;
        component_id: any;
    }): Promise<void>;
}
