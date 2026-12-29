-- Turns the bare citations of the spec and the log into links inside the PDF.
-- `§5.3` leads to its section and `I-012` to its entry, where the document holds
-- them. A citation of the core, "the core's §13.9", stays plain, with the list
-- that follows it. A link of the contents or the index follows its heading's new
-- name, and a heading holds no link.

local known = {}
local renamed = {}  -- the anchor on GitHub to the name here

local function key(header)
  local text = pandoc.utils.stringify(header)
  local entry = text:match("^I%-%d%d%d")
  if entry then return entry end
  local section = text:match("^(%d+%.%d+) ") or text:match("^(%d+)%. ")
  return section and "s" .. section
end

local function name(header)
  local k = key(header)
  if not k then return nil end
  renamed[header.identifier] = k
  header.identifier = k
  known[k] = true
  return header
end

-- The text around one citation in a word, as in "(§5.3," or "**(I-012)**".
local function split(word)
  local before, number, after = word:match("^(.-)§(%d+%.%d+)(.*)$")
  if not number then before, number, after = word:match("^(.-)§(%d+)(.*)$") end
  if number then return before, "§" .. number, "s" .. number, after end
  local b, entry, a = word:match("^(.-)(I%-%d%d%d)(.*)$")
  if entry then return b, entry, entry, a end
end

local function link(inlines)
  local out, core = pandoc.Inlines({}), false
  for _, el in ipairs(inlines) do
    if el.t == "Str" then
      local before, text, target, after = split(el.text)
      if text and text:match("^§") and core and before == "" then
        out:insert(el)
        core = after == "" or after == ","
      elseif text and known[target] then
        if before ~= "" then out:insert(pandoc.Str(before)) end
        out:insert(pandoc.Link(text, "#" .. target))
        if after ~= "" then out:insert(pandoc.Str(after)) end
        core = false
      else
        out:insert(el)
        core = el.text:match("core[’']s$") ~= nil or core and el.text == "and"
      end
    else
      out:insert(el)
      if el.t ~= "Space" and el.t ~= "SoftBreak" then core = false end
    end
  end
  return out
end

local function follow(el)
  local new = renamed[el.target:match("^#(.*)$")]
  if new then el.target = "#" .. new end
  return el, false
end

local function skip(el) return el, false end

return {
  { Header = name },
  { traverse = "topdown", Inlines = link, Link = follow, Header = skip },
}
