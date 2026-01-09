import type { Schema, Struct } from '@strapi/strapi';

export interface ProjectFeature extends Struct.ComponentSchema {
  collectionName: 'components_project_features';
  info: {
    displayName: 'feature';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    title: Schema.Attribute.String;
  };
}

export interface ProjectSeo extends Struct.ComponentSchema {
  collectionName: 'components_project_seos';
  info: {
    displayName: 'seo';
    icon: 'brush';
  };
  attributes: {
    og_desc: Schema.Attribute.String;
    og_media: Schema.Attribute.Media<'images'>;
    og_title: Schema.Attribute.String;
    og_type: Schema.Attribute.String & Schema.Attribute.DefaultTo<'website'>;
    og_url: Schema.Attribute.String;
    page_desc: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'defult'>;
    page_name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'default'>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'project.feature': ProjectFeature;
      'project.seo': ProjectSeo;
    }
  }
}
