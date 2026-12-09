interface GetPageDataRequest {
    pageSlug: string;
    versionId?: string;
    variantId?: string;
    lang?: string;
    callForceFully?: boolean;
    include_fields_meta?: boolean;
}
interface GetSingleTypeContentRequest {
    versionId: string;
    modelName: string;
    componentId: string;
    ssrKey: string;
    enableSSR: boolean;
    callForceFully?: boolean;
    include_fields_meta?: boolean;
}
interface GetCollectionContentByIdRequest {
    id: string | undefined;
    versionId: string | undefined;
    modelName: string;
    componentId: string;
    ssrKey: string;
    enableSSR: boolean;
    include_fields_meta?: boolean;
}
interface GetCollectionRecordsByInternalName {
    modelInternalName: string;
    include_fields_meta?: boolean;
    limit?: number;
    skip?: number;
}
interface getLocationsByPlaceName {
    radius: any;
    modelInternalName: string;
    fieldKey: string;
    fieldValue: string;
    fieldsToQuery: string;
    sortBy?: string;
    sortType?: string;
    contentDataSortBy?: string;
    limit?: string;
    skip?: string;
    relationField?: string;
    relationFieldDataToQuery?: string;
    filter?: any;
    enableSSR?: any;
    fieldType?: 'parent' | 'child';
}
interface GetContentModelRecordsByFieldKeyValue {
    modelInternalName: string;
    fieldKey: string;
    fieldValue: string;
    fieldsToQuery: string;
    sortBy?: string;
    sortType?: string;
    contentDataSortBy?: string;
    limit?: string;
    skip?: string;
    relationField?: string;
    relationFieldDataToQuery?: string;
    filter?: any;
    enableSSR?: any;
    fieldType?: 'parent' | 'child';
    callForceFully?: boolean;
}
interface searchContentModelRecordsByFieldKeyValue {
    modelInternalName: string;
    fieldKey: string;
    fieldValue: string;
    fieldsToQuery: string;
    sortBy?: string;
    orderBy?: string;
    limit?: string;
    skip?: string;
    relationField?: string;
    relationFieldDataToQuery?: string;
    filter?: any;
    ssrKey?: string;
    enableSSR?: any;
    fieldType?: 'parent' | 'child';
    callForceFully?: boolean;
}
interface searchMultipleContentModelRecordsByFieldKeyValue {
    modelInternalNames: string;
    fieldKey?: string;
    fieldsToQuery?: string;
    sortBy?: string;
    orderBy?: string;
    limit?: string;
    skip?: string;
    enableSSR?: boolean;
    ssrKey?: string;
    fieldType?: 'parent' | 'child';
    searchText: string;
}
interface mulipleContentModelRecordSearch {
    modelInternalNames: string;
    fieldKey?: string;
    fieldsToQuery?: string;
    sortBy?: string;
    orderBy?: string;
    limit?: string;
    skip?: string;
    enableSSR?: boolean;
    ssrKey?: string;
    fieldType?: 'parent' | 'child';
    searchText: string;
    include_fields_meta?: boolean;
}
interface fetchContentModelRecordsByFieldKeyValue {
    modelInternalName: string;
    fieldKey: string;
    fieldValue: string;
    fieldsToQuery: string;
    sortBy?: string;
    orderBy?: string;
    contentDataSortBy?: string;
    limit?: string;
    skip?: string;
    relationField?: string;
    relationFieldDataToQuery?: string;
    filter?: any;
    enableSSR?: any;
    fieldType?: 'parent' | 'child';
}
export interface expFilterRule {
    action: 'contains' | 'does_not_contains' | 'equal_to' | 'not_equal_to' | 'greater_than' | 'less_than' | 'greater_than_or_equal_to' | 'less_than_or_equal_to';
    field_name: string;
    value: string | number | string[];
}
export interface expFilter {
    group: {
        operator: 'AND' | 'OR';
        rules: expFilterRule[];
    };
}
export interface contentModelRecordSearch {
    modelInternalName: string;
    fields: string;
    sortBy?: string;
    sortOrder?: string;
    limit?: string;
    skip?: string;
    relationField?: string;
    relationFieldDataToQuery?: string;
    parent_filter?: expFilter[];
    child_filter?: expFilter[];
    parent_child_filter_operator?: 'AND' | 'OR';
    ssrKey?: string;
    enableSSR?: any;
    fieldType?: 'parent' | 'child';
    callForceFully?: boolean;
    include_fields_meta?: boolean;
}
export interface multiModelContentSearch {
    modelInternalNames: string;
    fieldsToQuery?: string;
    sortBy?: string;
    sortOrder?: string;
    limit?: string;
    skip?: string;
    enableSSR?: boolean;
    ssrKey?: string;
    fieldType?: 'parent' | 'child';
    searchText: string;
    include_fields_meta?: boolean;
}
export declare class ContentService {
    private static __pageData__;
    static getPageDataBySlug({ pageSlug, versionId, lang, }: GetPageDataRequest): Promise<any>;
    static getCollectionRecordsByCollectionInternalName({ modelInternalName, }: GetCollectionRecordsByInternalName): Promise<any>;
    static getCollectionTypeContentById({ id, versionId, modelName, componentId, ssrKey, enableSSR, }: GetCollectionContentByIdRequest): Promise<any>;
    static getRecordById({ id, versionId, modelName, componentId, ssrKey, enableSSR, }: GetCollectionContentByIdRequest): Promise<any>;
    static getLocationsByPlaceName({ radius, modelInternalName, fieldKey, fieldValue, fieldsToQuery, sortBy, sortType, limit, skip, relationField, relationFieldDataToQuery, filter, contentDataSortBy, enableSSR, fieldType, }: getLocationsByPlaceName): Promise<any>;
    static getSingleTypeContent({ versionId, modelName, componentId, ssrKey, enableSSR, callForceFully, }: GetSingleTypeContentRequest): Promise<any>;
    static getMenuById(menuId: any): Promise<any>;
    static searchMultipleContentModelRecordsByFieldKeyValuePOST({ modelInternalNames, fieldKey, fieldsToQuery, sortBy, orderBy, limit, skip, enableSSR, ssrKey, searchText }: searchMultipleContentModelRecordsByFieldKeyValue): Promise<any>;
    static searchContentModelRecordsByFieldKeyValuePOST({ modelInternalName, fieldKey, fieldValue, fieldsToQuery, sortBy, orderBy, limit, skip, relationField, relationFieldDataToQuery, filter, enableSSR, ssrKey, fieldType, }: searchContentModelRecordsByFieldKeyValue): Promise<any>;
    static searchContentModelRecordsByFieldKeyValueGET({ modelInternalName, fieldKey, fieldValue, fieldsToQuery, sortBy, orderBy, limit, skip, relationField, relationFieldDataToQuery, filter, ssrKey, enableSSR, fieldType, callForceFully }: searchContentModelRecordsByFieldKeyValue): Promise<any>;
    static getContentModelRecordsByFieldKeyValue({ modelInternalName, fieldKey, fieldValue, fieldsToQuery, sortBy, sortType, limit, skip, relationField, relationFieldDataToQuery, filter, contentDataSortBy, enableSSR, fieldType, callForceFully, }: GetContentModelRecordsByFieldKeyValue): Promise<any>;
    static fetchContentModelRecordsByFieldKeyValue({ modelInternalName, fieldKey, fieldValue, fieldsToQuery, sortBy, orderBy, limit, skip, relationField, relationFieldDataToQuery, filter, contentDataSortBy, enableSSR, fieldType }: fetchContentModelRecordsByFieldKeyValue): Promise<any>;
    static getFormFieldsByFormId({ formId }: {
        formId: string;
    }): Promise<any>;
    static getForms(): Promise<any>;
    static getPageData(): any;
    static setPageData(pageData: any): void;
    static parseVariableSafeValue(variableName: any): any;
    static parseVariableValue(variableName: any): any;
    static prepareImageUrl({ imagePath, fileType }: {
        imagePath: any;
        fileType: any;
    }): string;
    static getMediaHostName(): string;
    static parseImageURL(image: any): any;
    /**
     * Content Service V2 APIs
     */
    static V2: {
        new (): {};
        getPageDataBySlug({ pageSlug, versionId, variantId, lang, include_fields_meta, }: GetPageDataRequest): Promise<any>;
        getCollectionRecordsByCollectionInternalName({ modelInternalName, include_fields_meta, limit, skip }: GetCollectionRecordsByInternalName): Promise<any>;
        getCollectionTypeContentById({ id, versionId, modelName, componentId, ssrKey, enableSSR, include_fields_meta, }: GetCollectionContentByIdRequest): Promise<any>;
        getRecordById({ id, versionId, modelName, componentId, ssrKey, enableSSR, include_fields_meta, }: GetCollectionContentByIdRequest): Promise<any>;
        getSingleTypeContent({ versionId, modelName, componentId, ssrKey, enableSSR, callForceFully, include_fields_meta, }: GetSingleTypeContentRequest): Promise<any>;
        getMenuById(menuId: any, include_fields_meta?: boolean): Promise<any>;
        /**
         * This API is used to search records across multiple content models.
         */
        multiModelContentSearch({ modelInternalNames, fieldsToQuery, sortBy, sortOrder, limit, skip, enableSSR, ssrKey, searchText, include_fields_meta, }: multiModelContentSearch): Promise<any>;
        /**
         * This API is used to search records within a single content model.
         * Supports two modes: filter-based search (POST) or simple retrieval (GET).
         */
        contentModelRecordSearch({ modelInternalName, fields, sortBy, sortOrder, limit, skip, relationField, relationFieldDataToQuery, parent_filter, child_filter, parent_child_filter_operator, enableSSR, ssrKey, fieldType, callForceFully, include_fields_meta, }: contentModelRecordSearch): Promise<any>;
        mulipleContentModelRecordSearch({ modelInternalNames, fieldKey, fieldsToQuery, sortBy, orderBy, limit, skip, enableSSR, ssrKey, searchText, include_fields_meta }: mulipleContentModelRecordSearch): Promise<any>;
    };
}
export {};
