# frozen_string_literal: true

module Jekyll
  class CchPage < Page
    def initialize(site, dir, page_data)
      @site = site
      @base = site.source
      @dir = dir
      @name = "index.html"

      process(@name)
      self.data = page_data
      self.content = ""
    end
  end

  class CchGenerator < Generator
    safe true
    priority :low

    def generate(site)
      data = site.data["cch"]
      return if data.nil?

      add(site, "solutions", hub("Solutions", "What we do, split by the problem.", "solutions"))
      add(site, "services", hub("Services", "The work that continues after the first delivery.", "services"))
      add(site, "industries", hub("Industries", "Where the work has been.", "industries"))
      add(site, "faqs", hub("FAQs", "Straight answers before a call.", "faqs"))
      add(site, "case-studies", hub("Case Studies", "Delivery record and how an engagement is shaped.", "cases"))

      Array(data["practices"]).each do |practice|
        add(
          site,
          File.join("solutions", practice["id"]),
          practice_page(practice, "hub")
        )
        Array(practice["capabilities"]).each do |capability|
          add(
            site,
            File.join("solutions", practice["id"], capability["id"]),
            practice_page(practice, "leaf", capability)
          )
        end
      end

      Array(data["services"]).each do |service|
        add(
          site,
          File.join("services", service["id"]),
          {
            "layout" => "studio",
            "title" => service["title"],
            "description" => service["summary"],
            "view" => "service",
            "service_id" => service["id"]
          }
        )
      end

      Array(data["cases"]).each do |item|
        add(
          site,
          File.join("case-studies", item["id"]),
          {
            "layout" => "studio",
            "title" => item["title"],
            "description" => item["summary"],
            "view" => "case",
            "case_id" => item["id"]
          }
        )
      end
    end

    def add(site, dir, page_data)
      site.pages << CchPage.new(site, dir, page_data)
    end

    def hub(title, description, view)
      {
        "layout" => "studio",
        "title" => title,
        "description" => description,
        "view" => view
      }
    end

    def practice_page(practice, view, capability = nil)
      title = capability ? capability["title"] : practice["title"]
      description = capability ? capability["summary"] : practice["summary"]
      {
        "layout" => "studio",
        "title" => title,
        "description" => description,
        "view" => view,
        "practice_id" => practice["id"],
        "capability_id" => capability && capability["id"]
      }
    end
  end
end
