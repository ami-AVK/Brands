export default ({ env }) => ({
  upload: {
    config: {
      provider: 'aws-s3',
      providerOptions: {
        s3Options: {
          // --- ИЗМЕНЕНИЕ 1: Ключи внутри объекта credentials ---
          credentials: {
            accessKeyId: env('AWS_ACCESS_KEY_ID'),
            secretAccessKey: env('AWS_ACCESS_SECRET'),
          },
          // -----------------------------------------------------
          
          region: env('AWS_REGION'), // ru-1
          endpoint: env('AWS_ENDPOINT'), // https://s3.ru1.storage.beget.cloud
          
          // --- ИЗМЕНЕНИЕ 2: Обязательно для Beget ---
          forcePathStyle: true, 
          // Это заставляет SDK обращаться как s3.domain.com/bucket 
          // вместо bucket.s3.domain.com, что часто решает проблемы DNS
          
          params: {
            Bucket: env('AWS_BUCKET'),
          },
        },
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
});